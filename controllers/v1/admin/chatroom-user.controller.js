const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { ChatRoom, User, UserChatRooms } = require('../../../models');
const { Op } = require('sequelize');
exports.addUser = catchAsync(async (req, res, next) => {
    const { userId, chatRoomId } = req.body;
    const user = await User.findByPk(userId);
    const chatroom = await ChatRoom.findByPk(chatRoomId);
    if (!chatroom || !user) return next(new AppError("One of entries not found!", 404));
    await UserChatRooms.create({ chatRoomId, userId });
    return res.status(200).json({ msg: "OK" });
});
exports.getUsers = catchAsync(async (req, res, next) => {
    const { limit = 20, page = 1 } = req.query;
    const offset = limit * (page - 1);
    const ids = [];
    const user_ids = await UserChatRooms.findAll({ where: { chatRoomId: req.params.id }, attributes: ['userId'], raw: true });
    for (var i = 0; i < user_ids.length; i++) {
        ids.push(user_ids[i].userId);
    }
    console.log(ids);
    const attributes = ['id', 'firstName', 'lastName', 'avatar', 'email'];
    const { count, rows } = await User.findAndCountAll({ where: { id: { [Op.in]: ids } }, attributes, limit, offset });
    return res.status(200).json({ count, data: rows });
});
exports.remove = catchAsync(async (req, res, next) => {
    const { chatRoomId, userId } = req.body;
    const user_chatroom = await UserChatRooms.findOne({ where: { chatRoomId: chatRoomId, userId: userId } })
    if (!user_chatroom) return next(new AppError("This entry not found", 404));
    await user_chatroom.destroy();
    return res.status(200).json({ msg: "OK" });
});