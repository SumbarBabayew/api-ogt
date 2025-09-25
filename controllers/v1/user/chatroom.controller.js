const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { ChatRoom, UserChatRooms } = require('../../../models');
const { search_body } = require('../../../utils/search_body');
const { Op } = require('sequelize');
const { deleteFile } = require('../../../utils/file');
const sharp = require('sharp');
const uuid = require('uuid');
exports.getAll = catchAsync(async (req, res, next) => {
    console.log("In other controller: ", req.headers.authorization);
    const { limit = 20, offset, keyword } = req.query;
    const order = [['orderNumber', 'ASC']];
    var where = {}
    const user_rooms = await UserChatRooms.findAll({ where: { userId: req.user.id }, attributes: ['chatRoomId'], raw: true });
    let room_ids = [];
    for (var i = 0; i < user_rooms.length; i++) {
        room_ids.push(user_rooms[i].chatRoomId);
    }
    where = { [Op.or]: { id: { [Op.or]: room_ids }, isPrivate: { [Op.ne]: true }, creatorId: { [Op.eq]: req.user.id } } };
    if (keyword) where = search_body(['nameRu', 'nameEn'], keyword);
    const { count, rows } = await ChatRoom.findAndCountAll({ where, limit, offset, order });
    return res.status(200).json({ count, data: rows });
});
exports.getOne = catchAsync(async (req, res, next) => {
    const chatroom = await ChatRoom.findOne({ where: { id: req.params.id } });
    if (!chatroom) return next(new AppError("This entry not found!", 404));
    const count = await UserChatRooms.count({ where: { chatRoomId: req.params.id } });
    chatroom.memberCount = count;
    await chatroom.save();
    console.log(chatroom.creatorId);
    return res.status(200).send(chatroom);
});

exports.create = catchAsync(async (req, res, next) => {
    console.log(req.body);
    const chatroom = await ChatRoom.create(req.body);
    chatroom.creatorId = req.user.id;
    await chatroom.save();
    console.log('User id is:', req.user.id);
    await UserChatRooms.create({ userId: req.user.id, chatRoomId: chatroom.id });
    // if(req.body.users) var users = JSON.parse(req.body.users);
    for (var i of req.body.users) {
        await UserChatRooms.create({ userId: i, chatRoomId: chatroom.id });
    }

    return res.status(201).send(chatroom);
});

exports.remove = catchAsync(async (req, res, next) => {
    const chatroom = await ChatRoom.findByPk(req.params.id);
    if (!chatroom) return next(new AppError("This entry not found!", 404));
    if (chatroom.creatorId != req.user.id) return next(new AppError("This is not your chatroom!", 404));
    if (chatroom.image) deleteFile(chatroom.image);
    await chatroom.destroy();
    await UserChatRooms.destroy({ where: { chatRoomId: chatroom.id } });
    return res.status(200).json({ msg: "OK" });
})

exports.uploadImage = catchAsync(async (req, res, next) => {
    if (!req.files || !req.files.images)
        return next(new AppError("Provide Image", 404));

    const chatroom = await ChatRoom.findByPk(req.params.id);
    if (!chatroom) return next(new AppError("This entry not found", 404));
    if (chatroom.image) deleteFile(chatroom.image);
    const image = `./public/chatrooms/${uuid.v4()}.webp`;
    await sharp(req.files.images.data)
        .toFormat("webp")
        .webp({ quality: 60 })
        .toFile(image);

    await chatroom.update({ image });

    return res.status(201).json({ msg: "Success" });
});
