const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { FlightRequest, AvailableFlight, FlightCountry, Event } = require('../../../models');
const attributes = { exclude: ['createdAt', 'updatedAt'] };

const include = [{ model: AvailableFlight, as: "flight", attributes, include: [{ model: FlightCountry, as: "start", attributes }, { model: FlightCountry, as: "destination", attributes }] }, { model: Event, as: 'event', attributes: ['id', 'name'] }];
exports.getAll = catchAsync(async (req, res, next) => {
    const { limit = 20, page = 1, eventId } = req.query;
    const offset = limit * page - limit;
    var where = {};
    if (eventId) where.eventId = eventId;
    const { count, rows } = await FlightRequest.findAndCountAll({ eventId, limit, offset, include });
    return res.status(200).json({ count, data: rows });
});

exports.getOne = catchAsync(async (req, res, next) => {
    const flightRequest = await FlightRequest.findOne({ where: { id: req.params.id }, include });
    if (!flightRequest) return next(new AppError("This entry not found", 404));
    return res.status(200).send(flightRequest);
});
exports.create = catchAsync(async (req, res, next) => {
    const flightRequest = await FlightRequest.create(req.body);
    return res.status(201).send(flightRequest);
})
exports.update = catchAsync(async (req, res, next) => {
    const flightRequest = await FlightRequest.findOne({ where: { id: req.params.id } });
    if (!flightRequest) return next(new AppError("This entry not found", 404));
    await flightRequest.update(req.body);
    return res.status(200).send(flightRequest);
});

exports.remove = catchAsync(async (req, res, next) => {
    const flightRequest = await FlightRequest.findOne({ where: { id: req.params.id } });
    if (!flightRequest) return next(new AppError("This entry not found", 404));
    await flightRequest.destroy();
    return res.status(200).json({ msg: "OK" });
});