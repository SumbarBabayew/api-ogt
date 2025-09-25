const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { User, Message, UserChatRooms, ChatRoomMessage, ParticipantCompany } = require('../../../models');
const uuid = require('uuid');
const sharp = require('sharp');
const { deleteFile } = require('../../../utils/file')
const bcrypt = require('bcryptjs');
const { Op } = require('sequelize');
exports.getProfile = catchAsync(async (req, res, next) => {
    const include = [{ model: ParticipantCompany, as: 'participantCompany', attributes: { exclude: ['infoEn', 'infoRu', 'infoX', 'createdAt', 'updatedAt'] } }];
    const user = await User.findOne({ where: { id: req.user.id }, include, attributes: { exclude: ['password', 'createdAt', 'updatedAt'] } });
    return res.status(200).send(user);
})
exports.updateUser = catchAsync(async (req, res, next) => {
    console.log(req.body);
    const user = await User.findOne({ where: { id: req.user.id } });
    if (!user)
        return next(new AppError("user did not found with that ID", 404));
    if (req.body.password) return next(new AppError("Do not use this route"));
    await user.update(req.body);
    return res.status(200).send(user);
});
exports.updatePassword = catchAsync(async (req, res, next) => {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) return next(new AppError("Some params missing"));
    const user = await User.findOne({ where: { id: req.user.id } });
    if (currentPassword && newPassword) {
        if (!(await bcrypt.compare(currentPassword, user.password)))
            return next(new AppError("Your current password is not correct", 401));

        user.update({
            password: await bcrypt.hash(newPassword, parseInt(process.env.BCRYPT_ROUND)),
        });
        return res.status(200).json({ msg: "Success" });
    }
})

exports.uploadAvatar = catchAsync(async (req, res, next) => {
    if (!req.files || !req.files.images)
        return next(new AppError("Provide Image", 404));

    const user = await User.findByPk(req.user.id);
    if (!user) return next(new AppError("User not found", 404));
    if (user.avatar) deleteFile(user.avatar);
    const avatar = `./public/users/avatars/${uuid.v4()}.webp`;
    await sharp(req.files.images.data)
        .toFormat("webp")
        .webp({ quality: 60 })
        .toFile(avatar);

    await user.update({ avatar });

    return res.status(201).json({ msg: "Success" });
});

exports.deleteUser = catchAsync(async (req, res, next) => {
    const user = await User.findOne({ where: { id: req.user.id } });
    if (!user) return next(new AppError("This user not found", 404));
    if (user.avatar) deleteFile(user.avatar);
    await Message.destroy({where: {
        [Op.or]:[{senderId: user.id, receiverId: user.id}]
    }});
    await ChatRoomMessage.destroy({where: {senderId: user.id}});
    await UserChatRooms.destroy({where: {userId: user.id}});
    await user.destroy();
    return res.status(200).json({ msg: "Deleted" });
});