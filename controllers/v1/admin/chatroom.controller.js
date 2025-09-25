const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { ChatRoom, User, UserChatRooms } = require('../../../models');
const { deleteFile } = require('../../../utils/file')
const { search_body } = require('../../../utils/search_body')
const sharp = require('sharp');
const uuid = require('uuid');
exports.getAll = catchAsync(async (req, res, next) => {
    const { limit = 20, page = 1, keyword } = req.query;
    const offset = limit * (page - 1);
    const order = [['orderNumber', 'ASC']];
    // const include = [{ model: User, attributes: ['id', 'firstName', 'lastName'], as: "chatroom_users" }];
    var where = {};
    if (keyword) where = search_body(['nameRu', 'nameEn'], keyword);
    const { count, rows } = await ChatRoom.findAndCountAll({ where, limit, offset, order, attributes: { exclude: ['createdAt', 'updatedAt'] } });
    return res.status(200).json({ count, data: rows });
});
exports.getOne = catchAsync(async (req, res, next) => {
    const chatroom = await ChatRoom.findOne({ where: { id: req.params.id } });
    if (!chatroom) return next(new AppError("This entry not found!", 404));
    const count = await UserChatRooms.count({where: {chatRoomId: req.params.id}});
    chatroom.memberCount = count;
    await chatroom.save();
    return res.status(200).send(chatroom);
});

exports.create = catchAsync(async (req, res, next) => {
    const chatroom = await ChatRoom.create(req.body);
    return res.status(201).send(chatroom);
});

exports.update = catchAsync(async (req, res, next) => {
    const chatroom = await ChatRoom.findOne({ where: { id: req.params.id } });
    if (!chatroom) return next(new AppError("This entry not found!", 404));
    await chatroom.update(req.body);
    return res.status(200).send(chatroom);
});

exports.remove = catchAsync(async (req, res, next) => {
    const chatroom = await ChatRoom.findOne({ where: { id: req.params.id } });
    if (!chatroom) return next(new AppError("This entry not found!", 404));
    if (chatroom.image) deleteFile(chatroom.image);
    await chatroom.destroy();
    await UserChatRooms.destroy({where: {chatRoomId: req.params.id}});
    return res.status(200).json({ msg: "OK" });
});

exports.uploadImage = catchAsync(async (req, res, next) => {
    if (!req.files || !req.files.images)
        return next(new AppError("Provide Image", 404));

    const chatroom = await ChatRoom.findByPk(req.params.id);

    if (!chatroom) return next(new AppError("chatroom not found ", 404));
    if (chatroom.image) deleteFile(chatroom.image);

    const filename = `${uuid.v4()}.webp`;
    const image = `./public/chatrooms/${filename}`;
    await sharp(req.files.images.data)
        .toFormat("webp")
        .webp()
        .toFile(image);

    await chatroom.update({ image });
    return res.status(201).json({ msg: "Image uploaded successfully" });
});