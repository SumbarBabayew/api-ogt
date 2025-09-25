const { Hotel, AccomodationRequest, Event } = require("../../../models");
const AppError = require("../../../utils/appError");
const catchAsync = require("../../../utils/catchAsync");


exports.getAll = catchAsync(async (req, res, next) => {
    const { page = 1, limit = 20, eventId } = req.query;
    const offset = limit * (page - 1);
    var where = {};
    if (eventId) where.eventId = eventId;
    const include = [{ model: Event, as: 'event' }];
    const { count, rows } = await AccomodationRequest.findAndCountAll({ where, limit, offset, include });
    return res.status(200).json({ count, data: rows })
})
exports.create = catchAsync(async (req, res, next) => {
    const request = await AccomodationRequest.create();
    return res.status(200).send(request);
});

exports.getOne = catchAsync(async (req, res, next) => {
    const request = await AccomodationRequest.findOne({ where: { id: req.params.id } });
    if (!request) return next(new AppError("This request not found", 404));
    return res.status(200).send(request);
})

exports.update = catchAsync(async (req, res, next) => {
    const request = await AccomodationRequest.findOne({ where: { id: req.params.id } });
    if (!request) return next(new AppError("This request not found", 404));
    await request.update(req.body);
    return res.status(200).send(request);
})

exports.remove = catchAsync(async (req, res, next) => {
    const request = await AccomodationRequest.findOne({ where: { id: req.params.id } });
    if (!request) return next(new AppError("This request not found", 404));
    await request.destroy(req.body);
    return res.status(200).send(request);
})