const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { TransferRequest, Transfer, TransferFeature, Event } = require('../../../models');

const attributes = { exclude: ['createdAt', 'updatedAt'] };
// const include = [{ model: AvailableFlight, as: "flight", attributes, include: [{ model: FlightCountry, as: "start", attributes }, { model: FlightCountry, as: "destination", attributes }] }];

exports.getAll = catchAsync(async (req, res, next) => {
    const { limit = 20, page = 1 } = req.query;
    const offset = limit * page - limit;
    const attributes = {exclude: ['createdAt', 'updatedAt']};
    const include = [{model: TransferFeature, as: 'transferFeature', attributes, include: [{model: Transfer, as: 'transfer', attributes}]}, {model: Event, as: 'event', attributes:['id', 'name']}];
    const { count, rows } = await TransferRequest.findAndCountAll({ limit, offset, include });
    return res.status(200).json({ count, data: rows });
});

exports.getOne = catchAsync(async (req, res, next) => {
    const include = [{model: TransferFeature, as: 'transferFeature', attributes, include: [{model: Transfer, as: 'transfer', attributes}]}, {model: Event, as: 'event', attributes:['id', 'name']}];
    const transferRequest = await TransferRequest.findOne({ where: { id: req.params.id }, include });
    if (!transferRequest) return next(new AppError("This entry not found", 404));
    return res.status(200).send(transferRequest);
});

exports.create = catchAsync(async (req, res, next) => {
    const transferRequest = await TransferRequest.create(req.body);
    return res.status(201).send(transferRequest);
});

exports.update = catchAsync(async (req, res, next) => {
    const transferRequest = await TransferRequest.findOne({ where: { id: req.params.id } });
    if (!transferRequest) return next(new AppError("This entry not found", 404));
    await transferRequest.update(req.body);
    return res.status(200).send(transferRequest);
});

exports.remove = catchAsync(async (req, res, next) => {
    const transferRequest = await TransferRequest.findOne({ where: { id: req.params.id } });
    if (!transferRequest) return next(new AppError("This entry not found", 404));
    await transferRequest.destroy();
    return res.status(200).json({ msg: "OK" });
});