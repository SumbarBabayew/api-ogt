const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { ParticipantCategory, ParticipantCompany, ParticipantCompanyCategories } = require('../../../models');

exports.getAll = catchAsync(async (req, res, next) => {
    const { limit = 20, page = 1, eventId } = req.query;
    const offset = limit * page - limit;
    var where = {};
    if (eventId) where.eventId = eventId;
    const attributes = { exclude: ['createdAt', 'updatedAt'] };
    const order = [['orderNumber', 'ASC']];

    // const include = [{ model: ParticipantCompany, as: "companies", attributes, order }];
    const { count, rows } = await ParticipantCategory.findAndCountAll({ where, limit, offset, attributes, order });
    return res.status(200).json({ count, data: rows });
})

exports.getOne = catchAsync(async (req, res, next) => {
    const participant = await ParticipantCategory.findByPk(req.params.id);
    if (!participant) return next(new AppError("This participant not found", 404));
    var ids = [];
    const category_ids = await ParticipantCompanyCategories.findAll({ where: { participantCategoryId: req.params.id }, raw: true });
    for (var i = 0; i < category_ids.length; i++) {
        console.log(i);
        ids.push(category_ids[i].participantCompanyId);
    }
    return res.status(200).send(participant);
});

exports.create = catchAsync(async (req, res, next) => {
    const participant = await ParticipantCategory.create(req.body);
    return res.status(200).send(participant);
});

exports.update = catchAsync(async (req, res, next) => {
    const participant = await ParticipantCategory.findByPk(req.params.id);
    if (!participant) return next(new AppError("This participant not found", 404));
    await participant.update(req.body);
    return res.status(200).send(participant);
});

exports.remove = catchAsync(async (req, res, next) => {
    const participant = await ParticipantCategory.findByPk(req.params.id);
    if (!participant) return next(new AppError("This participant not found", 404));
    await participant.destroy();
    return res.status(200).json({ msg: "Deleted" });
});