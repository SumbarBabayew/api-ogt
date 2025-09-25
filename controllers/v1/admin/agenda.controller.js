const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { Agenda, Session, Speaker, SpeakerSessions, Event } = require('../../../models');

exports.getAll = catchAsync(async (req, res, next) => {
    const { limit = 20, page = 1, eventId } = req.query;
    const offset = limit * page - limit;
    var where = {};
    if (eventId) where.eventId = eventId;
    const order = [['orderNumber', 'ASC']];
    const attributes = { exclude: ['createdAt', 'updatedAt'] };
    const include = [{ model: Session, as: 'session', attributes: ['id', 'nameEn', 'nameRu', 'nameX'] }, {model: Event, as: 'event'}];
    const { count, rows } = await Agenda.findAndCountAll({ where, limit, offset, attributes, order, include });
    return res.status(200).json({ count, data: rows });
});

exports.getOne = catchAsync(async (req, res, next) => {
    const order = [['orderNumber', 'ASC']];
    const include = [{ model: Session, as: 'session', order, attributes: { exclude: ['createdAt', 'updatedAt', 'aboutEn', 'aboutRu', 'aboutX'] } }];
    const agenda = await Agenda.findOne({ where: { id: req.params.id }, include });
    if (!agenda) return next(new AppError("This agenda not found", 404));
    return res.status(200).send(agenda);
});

exports.create = catchAsync(async (req, res, next) => {
    const agenda = await Agenda.create(req.body);
    if (req.body.sessionId) {
        console.log('update working');
        await Session.update({ agendaId: agenda.id }, { where: { id: req.body.sessionId } });
    }
    return res.status(200).send(agenda);
});

exports.update = catchAsync(async (req, res, next) => {
    const agenda = await Agenda.findByPk(req.params.id);
    if (!agenda) return next(new AppError("This agenda not found", 404));
    await agenda.update(req.body);
    if (req.body.sessionId) {
        console.log('update working');
        await Session.update({ agendaId: agenda.id }, { where: { id: req.body.sessionId } });
    }
    return res.status(200).send(agenda);
});

exports.remove = catchAsync(async (req, res, next) => {
    const organizer = await Agenda.findByPk(req.params.id);
    if (!organizer) return next(new AppError("This organizer not found", 404));
    if (organizer.sessionId) {
        const session = await Session.findByPk(organizer.sessionId);
        await session.update({ agendaId: null });
    }
    await organizer.destroy();
    return res.status(200).send(organizer);
});