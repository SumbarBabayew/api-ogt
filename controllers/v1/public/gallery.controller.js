const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { Gallery } = require('../../../models');

exports.getAll = catchAsync(async (req, res, next) => {
    const { limit, offset, eventId } = req.query;
    var where = {};
    if (eventId) where.eventId = eventId;
    const order = [['orderNumber', 'ASC']];
    const attributes = { exclude: ['images', 'createdAt', 'updatedAt'] };
    const { count, rows } = await Gallery.findAndCountAll({ where, limit, offset, attributes, order });
    return res.status(200).json({ count, data: rows });
});

exports.getOne = catchAsync(async (req, res, next) => {
    const gallery = await Gallery.findByPk(req.params.id);
    if (!gallery) return next(new AppError("This gallery not found", 404));
    return res.status(200).send(gallery);
});
