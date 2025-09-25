const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { UpcomingEvent } = require('../../../models');

exports.getAll = catchAsync(async (req, res, next) => {
    const { limit = 20, offset } = req.query;
    const order = [['orderNumber', 'ASC']];
    const { count, rows } = await UpcomingEvent.findAndCountAll({ limit, offset, order });
    return res.status(200).json({ count, data: rows });
})

exports.getOne = catchAsync(async (req, res, next) => {
    const upcoming = await UpcomingEvent.findByPk(req.params.id);
    if (!upcoming) return next(new AppError("This upcoming not found", 404));
    return res.status(200).send(upcoming);
});