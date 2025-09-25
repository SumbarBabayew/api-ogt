const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { promisify } = require("util");
const catchAsync = require("../../../utils/catchAsync");
const AppError = require("../../../utils/appError");
const { User } = require("../../../models");
const { createSendToken } = require("./../../../utils/createSendToken");
const { mailto } = require('../../../utils/mailer');
const {passwordTemplate} = require('../../../utils/templates');
require('dotenv').config();
exports.signup = catchAsync(async (req, res, next) => {
  const { email } = req.body;
  let x = Math.floor((Math.random() * 99999999) + 9999999);
  var password = x.toString();
  let found = await User.findOne({ where: { email } });
  if (found) {
    // mailto(email, `This is your temporary password for TURKMEN ENERGY app. You can change it after from your profile page. \n\n ${password}`);
    mailto(passwordTemplate(found.firstName || "Dear ", found.lastName || "Guest!", password, email));
    password = await bcrypt.hash(password, parseInt(process.env.BCRYPT_ROUND));
    await found.update({ password });
    return res.status(200).json({ msg: "Password updated" });
  }

  const newUser = await User.create({ email, password });
  mailto(passwordTemplate(newUser.firstName || "Dear ", newUser.lastName || "Guest!", password, email));
  return res.status(201).json({ "msg": "Password sent" });
});

exports.protect = catchAsync(async (req, res, next) => {
  let token;
  const {
    headers: { authorization },
  } = req;
  if (authorization && authorization.startsWith("Bearer")) {
    token = authorization.split(" ")[1];
  }
  if (!token) return next(new AppError("You are not logged as an User", 401));

  const decoded = await promisify(jwt.verify)(token, "kerim");

  const freshUser = await User.findOne({ where: { id: [decoded.id] } });

  if (!freshUser) return next(new AppError("Not found", 401));

  req.user = freshUser;
  next();
});

exports.login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;
  console.log(email, password);
  if (!email || !password) {
    return next(new AppError("Please provide email and password", 400));
  }

  const user = await User.findOne({ where: { email } });
  
  if(user.isBlocked || false) return next(new AppError("You are blocked MF!", 403));

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return next(new AppError("Incorrect email or password", 401));
  }
  createSendToken(user, 200, res);
});
