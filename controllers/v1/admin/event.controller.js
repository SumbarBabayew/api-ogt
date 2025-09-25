const catchAsync = require('./../../../utils/catchAsync');
const AppError = require('./../../../utils/appError');
const { Event, Gallery, Agenda, Session, FloorPlan, AboutConference, QuestionAnswer, ParticipantCategory, ParticipantCompanyCategories, EventHotels,
    SpeakerSessions,
    Notification,
    DelegateRegister,
    CulturalProgramRequest,
    FlightRequest,
    TransferRequest,
    VisaRequest

} = require('../../../models');
const uuid = require('uuid');
const sharp = require('sharp');
const { deleteFile } = require('../../../utils/file');
const { Op } = require('sequelize');
const questionanswer = require('../../../models/questionanswer');

exports.getAll = catchAsync(async (req, res, next) => {
    const { page = 1, limit = 20 } = req.query;
    const offset = limit * (page - 1);
    const order = [['orderNumber', 'ASC']];
    var attributes;
    if (limit > 50) attributes = ['id', 'name'];
    const { count, rows } = await Event.findAndCountAll({ limit, offset, order, attributes });
    return res.status(200).json({ count, data: rows });
});

exports.getOne = catchAsync(async (req, res, next) => {
    const event = await Event.findByPk(req.params.id);
    if (!event) return next(new AppError("This entry not found", 404));
    return res.status(200).send(event);
});

exports.create = catchAsync(async (req, res, next) => {
    req.body.isVisible = true;

    // ✅ Валидация Zoom Live
    if (req.body.zoomLive && !req.body.zoomUrl) {
        return next(new AppError("Zoom URL is required when Zoom Live is enabled", 400));
    }

    const event = await Event.create(req.body);
    return res.status(201).send(event);
});

exports.update = catchAsync(async (req, res, next) => {
    const event = await Event.findByPk(req.params.id);
    if (!event) return next(new AppError("This entry not found!", 404));

    // ✅ Валидация Zoom Live
    if (req.body.zoomLive && !req.body.zoomUrl) {
        return next(new AppError("Zoom URL is required when Zoom Live is enabled", 400));
    }

    await event.update(req.body);
    return res.status(200).send(event);
});

exports.uploadLogo = catchAsync(async (req, res, next) => {
    if (!req.files.images)
        return next(new AppError("Please provide speaker Image", 404));
    const event = await Event.findByPk(req.params.id);
    if (!event) return next(new AppError("Event not found ", 404));
    if (event.logo) deleteFile(event.logo);
    const filepath = `./public/events/${uuid.v4()}_logo.webp`;
    await sharp(req.files.images.data)
        .toFormat("webp")
        .webp()
        .toFile(filepath);

    await event.update({ logo: filepath });
    return res.status(201).send("Image Uploaded Successfully");
});

exports.uploadBanner = catchAsync(async (req, res, next) => {
    if (!req.files.images)
        return next(new AppError("Please provide speaker Image", 404));
    const event = await Event.findByPk(req.params.id);
    if (!event) return next(new AppError("Event not found ", 404));
    if (event.banner) deleteFile(event.banner);
    const filepath = `./public/events/${uuid.v4()}_banner.webp`;
    await sharp(req.files.images.data)
        .toFormat("webp")
        .webp()
        .toFile(filepath);

    await event.update({ banner: filepath });
    return res.status(201).send("Image Uploaded Successfully");
});

exports.remove = catchAsync(async (req, res, next) => {
    const event = await Event.findByPk(req.params.id);
    if (!event) return next(new AppError("This entry not found", 404));
    await Gallery.update({ eventId: null }, { where: { eventId: event.id } });
    await AboutConference.destroy({ where: { eventId: event.id } });
    const agenda_ids = [];
    const agendas = await Agenda.findAll({ where: { eventId: event.id }, attributes: ['id'], raw: true });
    for (var a = 0; a < agendas.length; a++) {
        agenda_ids.push(agendas[a].id);
    }
    //2.Find Sessions belongsTo Agendas
    const session_ids = [];
    const sessions = await Session.findAll({ where: { agendaId: { [Op.in]: agenda_ids } }, raw: true });
    for (var b = 0; b < sessions.length; b++) {
        session_ids.push(sessions[b].id);
    }
    //3.Find Speakers belongsTo Sessions
    const speaker_ids = [];
    const speakers = await SpeakerSessions.findAll({ where: { sessionId: { [Op.in]: session_ids } }, raw: true });
    for (var c = 0; c < speakers.length; c++) {
        speaker_ids.push(speakers[c].speakerId);
    }
    await SpeakerSessions.destroy({ where: { speakerId: { [Op.in]: speaker_ids } } });
    await Session.destroy({ where: { id: { [Op.in]: session_ids } } });
    await Agenda.destroy({ where: { id: { [Op.in]: agenda_ids } } });
    await FloorPlan.destroy({ where: { eventId: event.id } });
    await Notification.destroy({ where: { eventId: event.id } });
    await QuestionAnswer.destroy({ where: { eventId: event.id } });
    //Find participant categories to this event
    const participant_category_ids = [];
    const cat_ids = await ParticipantCategory.findAll({ where: { eventId: event.id }, raw: true });
    for (var c = 0; c < cat_ids.length; c++) {
        participant_category_ids.push(cat_ids[c].id);
    }
    await ParticipantCompanyCategories.destroy({ where: { participantCategoryId: { [Op.in]: participant_category_ids } } });
    await ParticipantCategory.destroy({ where: { id: { [Op.in]: participant_category_ids } } });
    await EventHotels.destroy({ where: { eventId: event.id } });
    //Do not delete any request, just set eventId field to null
    await DelegateRegister.update({ eventId: null }, { where: { eventId: event.id } });
    await CulturalProgramRequest.update({ eventId: null }, { where: { eventId: event.id } });
    await FlightRequest.update({ eventId: null }, { where: { eventId: event.id } });
    await TransferRequest.update({ eventId: null }, { where: { eventId: event.id } });
    await VisaRequest.update({ eventId: null }, { where: { eventId: event.id } });
    if(event.banner) deleteFile(event.banner);
    if(event.logo) deleteFile(event.logo);
    await event.destroy();
})
