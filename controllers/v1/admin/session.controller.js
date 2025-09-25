const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { Session, Speaker, SpeakerSessions, Event, Agenda } = require('../../../models');
const { Op } = require('sequelize');

exports.getAll = catchAsync(async (req, res, next) => {
    const { page = 1, limit = 20, eventId } = req.query;
    const offset = limit * (page - 1);
    var order = [["orderNumber", "ASC"]];
    var where = {};
    var agendaIds = [];

    if (eventId) {
        const event = await Event.findByPk(eventId);
        if (!event) return next(new AppError("This event not found!", 404));
        var agendas = await Agenda.findAll({ where: { eventId: eventId }, attributes: ['id'], order, raw: true });
        for(var b = 0; b< agendas.length; b++){
            agendaIds.push(agendas[b]['id']);
        }
        where.agendaId = {[Op.in]: agendaIds};
    }
    if(limit >= 100){
        order = [["createdAt", "ASC"]];
    }

    const { count, rows } = await Session.findAndCountAll({ where, limit, offset, order });
    return res.status(200).json({ count, data: rows });
});

exports.get = catchAsync(async (req, res, next) => {
    const session = await Session.findByPk(req.params.id);
    if (!session) return next(new AppError("This entry not found!", 404));
    var ids = [];
    var keynoteId = 0;
    var moderatorId = 0;
    const speaker_ids = await SpeakerSessions.findAll({ where: { sessionId: req.params.id }, raw: true });
    console.log(speaker_ids);
    for (var i = 0; i < speaker_ids.length; i++) {
        if (speaker_ids[i].isKeynote) keynoteId = speaker_ids[i].speakerId;
        if (speaker_ids[i].isModerator) moderatorId = speaker_ids[i].speakerId;
        ids.push(speaker_ids[i].speakerId);
    }
    const speakers = await Speaker.findAll({ where: { id: { [Op.in]: ids } }, attributes: { exclude: ['createdAt', 'updatedAt', 'descriptionEn', 'descriptionRu', 'descriptionX', 'orgLogo'] } });
    session.setDataValue('speakers', speakers);
    session.setDataValue('keynoteId', keynoteId);
    session.setDataValue('moderatorId', moderatorId);
    return res.status(200).send(session);
});

exports.create = catchAsync(async (req, res, next) => {
    const session = await Session.create(req.body);
    return res.status(201).send(session);
});

exports.update = catchAsync(async (req, res, next) => {
    const session = await Session.findByPk(req.params.id);
    if (!session) return next(new AppError("This entry not found", 404));
    await session.update(req.body);
    return res.status(200).send(session);
});

exports.remove = catchAsync(async (req, res, next) => {
    const session = await Session.findByPk(req.params.id);
    if (!session) return next(new AppError("This entry not found", 404));
    await session.destroy();
    return res.status(200).send({ "msg": "Deleted" });
});