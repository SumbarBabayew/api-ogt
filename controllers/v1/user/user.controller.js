const bcrypt = require("bcryptjs");
const AppError = require("../../../utils/appError");
const catchAsync = require("../../../utils/catchAsync");
const { User } = require("../../../models");
const { createSendToken } = require("../../../utils/createSendToken");
require('dotenv').config();
const uuid = require('uuid');
const { search_user } = require("../../../utils/search_body");

exports.getAllUsers = catchAsync(async (req, res, next) => {
  const { limit = 20, offset, keyword, sort_by, as } = req.query;
  var where = {};
  if (keyword) where = search_user(keyword);
  const attributes = { exclude: ['password', 'fcmToken', 'createdAt', 'updatedAt', 'connectedWith', 'isBlocked'] };
  const order = [['orderNumber', 'ASC']];
  if (sort_by && as) order = [[sort_by, as]];
  const { count, rows } = await User.findAndCountAll({ where, limit, offset, attributes, order });
  return res.status(200).json({ count, data: rows });
});

exports.getMe = catchAsync(async (req, res) => {
  return res.status(200).send(req.user);
});

exports.updateMyPassword = catchAsync(async (req, res, next) => {
  const user = await User.findOne({ where: { id: req.user.uuid } });
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword)
    return next(new AppError("You have to provide your current password", 400));

  if (newPassword.length < 6)
    return next(
      new AppError(
        "New Passwords are not the same or less than 6 characters",
        400
      )
    );

  if (!(await bcrypt.compare(currentPassword, user.password))) {
    return next(new AppError("Your current password is wrong", 401));
  }

  user.password = await bcrypt.hash(newPassword, parseInt(process.env.BCRYPT_ROUND));
  await user.save();

  createSendToken(user, 200, res);
});


exports.updateUser = catchAsync(async (req, res, next) => {
  const { id } = req.params;

  const user = await User.findByPk(id);
  if (!user) return next(new AppError("User not found", 404));

  // ✅ обновляем все поля
  const { firstName, lastName, email, position, orderNumber, isSpeaker, speakerId } = req.body;

  await user.update({
    firstName,
    lastName,
    email,
    position,
    orderNumber,
    isSpeaker,
    speakerId
  });

  return res.status(200).json(user);
});

// exports.deleteMe = catchAsync(async (req, res, next) => {
//   const userId = req.user.id;
//   const orders = await Orders.findAll({ where: { userId } });

//   // console.log(orders);
//   console.log(orders);
//   // await orders.update({ where: { userId: null } });

//   await Users.destroy({ where: { phone_number: req.user.phone_number } });

//   res.status(200).send(" Successfully Deleted");
// });
