const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { AvailableFlight, FlightCountry } = require('../../../models');

exports.getAll = catchAsync(async (req, res, next) => {
    const { limit = 20, page = 1, startId, destinationId } = req.query;
    var where = {};
    if (startId) where.startId = startId;
    if (destinationId) where.destinationId = destinationId;
    const offset = limit * page - limit;
    const attributes = { exclude: ['createdAt', 'updatedAt'] };
    const include = [{ model: FlightCountry, as: "start", attributes }, { model: FlightCountry, as: "destination", attributes }];
    const { count, rows } = await AvailableFlight.findAndCountAll({ where, limit, offset, include, attributes });
    return res.status(200).json({ count, data: rows });
});

exports.getOne = catchAsync(async (req, res, next) => {
    const flight = await AvailableFlight.findOne({ where: { id: req.params.id } });
    if (!flight) return next(new AppError("This entry not found!"));
    return res.status(200).send(flight);
});