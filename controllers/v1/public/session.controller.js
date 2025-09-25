const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { Session, Speaker, SpeakerSessions } = require('../../../models');
const { Op } = require('sequelize');

exports.getAll = catchAsync(async (req, res, next) => {
    const { page = 1, limit = 20 } = req.query;
    const offset = limit * (page - 1);
    const order = [["orderNumber", "ASC"]];
    const { count, rows } = await Session.findAndCountAll({ limit, offset, order });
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
        if(speaker_ids[i].isKeynote) keynoteId = speaker_ids[i].speakerId;
        if(speaker_ids[i].isModerator) moderatorId = speaker_ids[i].speakerId;
        ids.push(speaker_ids[i].speakerId);
    }
    const speakers = await Speaker.findAll({ where: { id: { [Op.in]: ids } }, attributes: { exclude: ['createdAt', 'updatedAt', 'descriptionEn', 'descriptionRu', 'descriptionX', 'orgLogo'] }, order: [['orderNumber', 'ASC']] });
    session.setDataValue('speakers', speakers);
    session.setDataValue('keynoteId', keynoteId);
    session.setDataValue('moderatorId', moderatorId);
    return res.status(200).send(session);
});