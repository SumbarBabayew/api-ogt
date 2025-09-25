const { Op } = require("sequelize");
const { Session, Speaker, User, Agenda, SpeakerSessions } = require("../../../models");
const AppError = require("../../../utils/appError");
const catchAsync = require("../../../utils/catchAsync");

exports.getAllSpeakers = catchAsync(async (req, res, next) => {
  var where = {};
  const { limit, offset, sessionId, eventId } = req.query;
  const order = [["orderNumber", "ASC"]];
  const attributes = { exclude: ['descriptionX', 'descriptionRu', 'descriptionEn', 'orgLogo', 'createdAt', 'updatedAt'] };
  if (eventId) {
    //TASKS:
    //1.Find Agendas belongsTo Events
    const agenda_ids = [];
    const agendas = await Agenda.findAll({ where: { eventId: eventId }, attributes: ['id'], raw: true });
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
    console.log(speaker_ids);
    const { count, rows } = await Speaker.findAndCountAll({ limit, offset, attributes, order, where: { id: { [Op.in]: speaker_ids } } });
    return res.status(200).json({ count, data: rows });
  }

  if (sessionId) where.sessionId = parseInt(sessionId);
  const { count, rows } = await Speaker.findAndCountAll({
    where,
    limit, offset,
    attributes,
    order
  });
  return res.status(200).json({ count, data: rows });
});

exports.getOneSpeaker = catchAsync(async (req, res, next) => {
  // const include = [{ model: Session, as: "session", attributes: { exclude: ["createdAt", "updatedAt", "orderNumber"] } }];

  const speaker = await Speaker.findOne({ where: { id: req.params.id } });
  if (!speaker) return next(new AppError("Speaker not found", 404));
  return res.status(200).send(speaker);
});
