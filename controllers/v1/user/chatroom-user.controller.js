const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { ChatRoom, User, UserChatRooms } = require('../../../models');
const { deleteFile } = require('../../../utils/file')
const { search_body } = require('../../../utils/search_body')
const sharp = require('sharp');
const uuid = require('uuid');
const { Op } = require('sequelize');

exports.getAll = catchAsync(async (req, res, next) => {
    const { limit, offset } = req.query;
    const ids = [];
    const user_ids = await UserChatRooms.findAll({ where: { userId: { [Op.ne]: req.user.id }, chatRoomId: req.params.id }, attributes: ['userId'], raw: true });
    for (var i = 0; i < user_ids.length; i++) {
        ids.push(user_ids[i].userId);
    }
    const attributes = ['id', 'firstName', 'lastName', 'avatar', 'position'];
    const { count, rows } = await User.findAndCountAll({ where: { id: { [Op.in]: ids } }, attributes, limit, offset });
    console.log(rows);
    return res.status(200).json({ count, data: rows });
});
exports.amIHere = catchAsync(async (req, res, next) => {
    const chatroom = await UserChatRooms.findOne({ where: { chatRoomId: req.params.id, userId: req.user.id } });
    if (!chatroom) return next(new AppError("You are not in this room!", 404));
    return res.status(200).json({ msg: "You are here" });
});
exports.join = catchAsync(async (req, res, next) => {
    const chatroom = await ChatRoom.findByPk(req.params.id);
    if (!chatroom) return next(new AppError("One of entries not found!", 404));
    const found = await UserChatRooms.findOne({ where: { chatRoomId: req.params.id, userId: req.user.id } });
    if (!found && chatroom.isPrivate) return next(new AppError("This room is private", 401));
    if (found) return next(new AppError("You are already here!", 201));
    await UserChatRooms.create({ chatRoomId: chatroom.id, userId: req.user.id });
    return res.status(200).json({ msg: "OK" });
});
exports.kickMe = catchAsync(async (req, res, next) => {
    const chatroom = await UserChatRooms.findOne({ where: { chatRoomId: req.params.id, userId: req.user.id } });
    if (!chatroom) return next(new AppError("You are not in this room!", 404));
    await chatroom.destroy();
    return res.status(200).json({ msg: "OK" });
});
//If user create his/her chatroom he/she can add another users in it
exports.addUser = catchAsync(async (req, res, next) => {
    console.log(req.body);
    const chatroom = await ChatRoom.findByPk(req.body.chatRoomId);
    if (!chatroom) return next(new AppError("One of entries not found!", 404));
    for (var i of req.body.users) {
        await UserChatRooms.create({ userId: i, chatRoomId: chatroom.id });
    }
    return res.status(200).json({ msg: "OK" });
});
//He/she can kick users from his/her chatroom
exports.remove = catchAsync(async (req, res, next) => {
    const { chatRoomId, userId } = req.body;
    const user_chatroom = await UserChatRooms.findOne({ where: { chatRoomId: chatRoomId, userId: userId } })
    if (!user_chatroom) return next(new AppError("This entry not found", 404));
    await user_chatroom.destroy();
    return res.status(200).json({ msg: "OK" });
});