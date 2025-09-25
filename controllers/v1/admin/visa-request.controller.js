const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { VisaRequest, Event } = require('../../../models');

exports.getAll = catchAsync(async (req, res, next) => {
    const { limit = 20, page = 1, eventId } = req.query;
    const offset = limit * (page - 1);
    var where = {};
    if (eventId) where.eventId = eventId;
    const include = [{ model: Event, as: 'event', attributes: ['id', 'name'] }];
    const { count, rows } = await VisaRequest.findAndCountAll({ where, limit, offset, include });
    return res.status(200).json({ count, data: rows });
});

exports.getOne = catchAsync(async (req, res, next) => {
    const visa_request = await VisaRequest.findOne({ where: { id: req.params.id } });
    if (!visa_request) return next(new AppError("This entry not found", 404));
    return res.status(200).send(visa_request);
});

exports.update = catchAsync(async (req, res, next) => {
    const visa_request = await VisaRequest.findOne({ where: { id: req.params.id } });
    if (!visa_request) return next(new AppError("This entry not found", 404));
    await visa_request.update(req.body);
    return res.status(200).send(visa_request);
});

exports.remove = catchAsync(async (req, res, next) => {
    const visa_request = await VisaRequest.findOne({ where: { id: req.params.id } });
    if (!visa_request) return next(new AppError("This entry not found", 404));
    await visa_request.destroy();
    return res.status(200).json({ msg: "OK" });
})

exports.create = catchAsync(async (req, res, next) => {
    const visa_request = await VisaRequest.create(req.body);
    return res.status(201).send(visa_request);
});