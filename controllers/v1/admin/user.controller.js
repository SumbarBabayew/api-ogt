const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { User, UserChatRooms, Message, ChatRoomMessage } = require('../../../models');
const uuid = require('uuid');
const sharp = require('sharp');
const { deleteFile } = require('../../../utils/file');
const bcrypt = require('bcryptjs');
const { search_user } = require('../../../utils/search_body');
const { mailto } = require('../../../utils/mailer');
const { passwordTemplate } = require('../../../utils/templates');
const { Op } = require('sequelize');

require('dotenv').config();
exports.getAllUsers = catchAsync(async (req, res, next) => {
    const { limit = 20, page = 1, keyword, sort_by, as } = req.query;
    var where = {};
    if (keyword) where = search_user(keyword);
    const offset = limit * page - limit;
    const attributes = { exclude: ['password'] };
    const order = [['orderNumber', 'ASC']];
    if (sort_by && as) order = [[sort_by, as]];
    const { count, rows } = await User.findAndCountAll({ where, limit, offset, attributes, order });
    return res.status(200).json({ count, data: rows });
});

exports.getOneUser = catchAsync(async (req, res, next) => {
    const user = await User.findOne({ where: { id: req.params.id } });
    if (!user) return next(new AppError("This user not found", 404));
    return res.status(200).send(user);
});

exports.createUser = catchAsync(async (req, res, next) => {
    const user = await User.create(req.body);
    if (req.body.password) {
        mailto(passwordTemplate(req.body.firstName, req.body.lastName, req.body.password, req.body.email));
        req.body.password = await bcrypt.hash(req.body.password, parseInt(process.env.BCRYPT_ROUND));
        await user.update({ password: req.body.password });
    }
    return res.status(201).send(user);
});

exports.updateUser = catchAsync(async (req, res, next) => {
    const user = await User.findOne({ where: { id: req.params.id } });
    if (!user)
        return next(new AppError("user did not found with that ID", 404));
    if (req.body.password) return next(new AppError("Do not use this route"));
    await user.update(req.body);
    return res.status(200).send(user);
});
exports.updatePassword = catchAsync(async (req, res, next) => {
    const user = await User.findOne({ where: { id: req.params.id } });
    if (!user)
        return next(new AppError("user did not found with that ID", 404));

    if (req.body.password) {
        req.body.password = await bcrypt.hash(req.body.password, parseInt(process.env.BCRYPT_ROUND));
    }
    await user.update(req.body);
    return res.status(200).send(user);
})
exports.deleteUser = catchAsync(async (req, res, next) => {
    const user = await User.findOne({ where: { id: req.params.id } });
    if (!user) return next(new AppError("This user not found", 404));
    if (user.avatar) deleteFile(avatar);
    await user.destroy();
    await ChatRoomMessage.destroy({ where: { senderId: user.id } });
    await Message.destroy({ where: { [Op.or]: { senderId: user.id, receiverId: user.id } } });
    await UserChatRooms.destroy({ where: { userId: user.id } });
    return res.status(200).json({ msg: "Deleted" });
});

exports.uploadAvatar = catchAsync(async (req, res, next) => {
    if (!req.files || !req.files.images)
        return next(new AppError("Provide Image", 404));

    const user = await User.findByPk(req.params.id);
    if (!user) return next(new AppError("User not found", 404));

    const avatar = `./public/users/avatars/${uuid.v4()}.webp`;
    await sharp(req.files.images.data)
        .toFormat("webp")
        .webp({ quality: 60 })
        .toFile(avatar);

    await user.update({ avatar });

    return res.status(201).json({ msg: "Success" });
});