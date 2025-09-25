const { Notification } = require("../../../models");
const sharp = require("sharp");
const AppError = require("../../../utils/appError");
const catchAsync = require("../../../utils/catchAsync");
const { sendNotificationToTopic } = require("../../../utils/sendNotification");
require("dotenv").config();
const { deleteFile } = require("../../../utils/file");
const uuid = require('uuid');

exports.getAllNotifications = catchAsync(async (req, res, next) => {
  const { limit = 20, page = 1, eventId } = req.query;
  const offset = limit * page - limit;
  var where = {};
  if(eventId) where.eventId = eventId;
  const attributes = { exclude: ['updatedAt', 'image', 'bodyTm', 'bodyRu', 'bodyEn'] };
  const { count, rows } = await Notification.findAndCountAll({
    limit,
    offset,
    where,
    attributes,
    order: [["createdAt", "desc"]],
  });
  return res.status(200).json({ count, data: rows });
});
exports.getNotification = catchAsync(async (req, res, next) => {
  const notification = await Notification.findOne({
    where: { id: req.params.id },
  });
  if (!notification) return next(new AppError("Notification  not found ", 404));
  return res.status(200).send(notification);
});

exports.addNotification = catchAsync(async (req, res, next) => {
  const newNotification = await Notification.create(req.body);
  return res.status(200).json(newNotification);
});

exports.editNotification = catchAsync(async (req, res, next) => {
  const notification = await Notification.findOne({ where: { id: req.params.id } });
  if (!notification) return next(new AppError("Notification  not found ", 404));
  await notification.update(req.body);

  return res.status(200).send(notification);
});

exports.deleteNotification = catchAsync(async (req, res, next) => {
  const notification = await Notification.findByPk(req.params.id);

  if (!notification) return next(new AppError("Notification not found", 404));
  if (notification.image) deleteFile(notification.image);
  if (notification.preview) deleteFile(notification.preview);
  await notification.destroy();

  return res.status(200).send("Successfully Deleted");
});

exports.uploadNotificationImage = catchAsync(async (req, res, next) => {
  if (!req.files || !req.files.images)
    return next(new AppError("Provide Image", 404));

  const notification = await Notification.findOne({ where: { id: req.params.id } });

  if (!notification) return next(new AppError("Notification  not found ", 404));
  //Delete images if exists
  if (notification.image) deleteFile(notification.image);
  if (notification.preview) deleteFile(notification.preview);

  const filename = `${uuid.v4()}.webp`;
  const preview = `./public/notifications/preview/${filename}`;
  const image = `./public/notifications/original/${filename}`;
  await sharp(req.files.images.data)
    .toFormat("webp")
    .webp()
    .toFile(image);

  await sharp(req.files.images.data)
    .toFormat("webp")
    .webp({ quality: 60 })
    .toFile(preview);

  await notification.update({ image, preview });
  // process.env.USSA_USERS_TOPIC
  // sendNotificationToTopic(
  //   process.env.USERS_TOPIC,
  //   notification.titleEn,
  //   notification.bodyEn,
  //   image
  // );
  return res.status(201).json({ msg: "Image uploaded successfully" });
});
