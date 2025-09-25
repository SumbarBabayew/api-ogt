const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { AboutConference, Event } = require('../../../models');

exports.getAll = catchAsync(async (req, res, next) => {
    const { limit = 20, page = 1 } = req.query;
    const offset = limit * (page - 1);
    const include = [{model: Event, as: 'event', attributes: ['id', 'name']}];
    const { count, rows } = await AboutConference.findAndCountAll({ limit, offset, include });
    return res.status(200).json({ count, data: rows });
});

exports.getOne = catchAsync(async (req, res, next) => {
    const about = await AboutConference.findByPk(req.params.id);
    if (!about) return next(new AppError("This entry not found", 404));
    return res.status(200).send(about);
});

exports.create = catchAsync(async (req, res, next) => {
    if (!req.body.eventId) return next(new AppError("Please provide eventId"));
    const found = await AboutConference.findOne({ where: { eventId: req.body.eventId } });
    if (!found) {
        const about = await AboutConference.create(req.body);
        return res.status(201).send(about);
    } else {
        await found.update(req.body);
    }
    return res.status(201).send(found);

})
exports.edit = catchAsync(async (req, res, next) => {
    const about = await AboutConference.findByPk(req.params.id);
    if (!about) return next(new AppError("This entry not found!", 404));
    await about.update(req.body);
    return res.status(200).send(about);
});

exports.remove = catchAsync(async (req, res, next) => {
    const about = await AboutConference.findByPk(req.params.id);
    if (!about) return next(new AppError("This entry not found!", 404));
    await about.destroy();
    return res.status(200).json({ msg: "Deleted" });
});