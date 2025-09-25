const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { Notification } = require('../../../models');

exports.getAllNotifications = catchAsync(async (req, res, next) => {
  const { limit = 20, page = 1, eventId } = req.query;
  const offset = limit * page - limit;
  var where = {};
  if (eventId) where.eventId = eventId;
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