const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { CulturalProgramRequest, Event } = require('../../../models');

const attributes = { exclude: ['createdAt', 'updatedAt'] };
// const include = [{ model: AvailableFlight, as: "flight", attributes, include: [{ model: FlightCountry, as: "start", attributes }, { model: FlightCountry, as: "destination", attributes }] }];

exports.getAll = catchAsync(async (req, res, next) => {
    const { limit = 20, page = 1 } = req.query;
    const offset = limit * page - limit;
    const attributes = {exclude: ['createdAt', 'updatedAt']};
    const { count, rows } = await CulturalProgramRequest.findAndCountAll({ limit, offset, attributes });
    return res.status(200).json({ count, data: rows });
});

exports.getOne = catchAsync(async (req, res, next) => {
    const culturalProgramRequest = await CulturalProgramRequest.findOne({ where: { id: req.params.id } });
    if (!culturalProgramRequest) return next(new AppError("This entry not found", 404));
    return res.status(200).send(culturalProgramRequest);
});

exports.create = catchAsync(async (req, res, next) => {
    const culturalProgramRequest = await CulturalProgramRequest.create(req.body);
    return res.status(201).send(culturalProgramRequest);
});

exports.update = catchAsync(async (req, res, next) => {
    const culturalProgramRequest = await CulturalProgramRequest.findOne({ where: { id: req.params.id } });
    if (!culturalProgramRequest) return next(new AppError("This entry not found", 404));
    await culturalProgramRequest.update(req.body);
    return res.status(200).send(culturalProgramRequest);
});

exports.remove = catchAsync(async (req, res, next) => {
    const culturalProgramRequest = await CulturalProgramRequest.findOne({ where: { id: req.params.id } });
    if (!culturalProgramRequest) return next(new AppError("This entry not found", 404));
    await culturalProgramRequest.destroy();
    return res.status(200).json({ msg: "OK" });
});