const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { Session, Speaker, SpeakerSessions } = require('../../../models');
const {Op} = require('sequelize');
exports.addUser = catchAsync(async (req, res, next) => {
    console.log(req.body);
    const { speakerId, sessionId, isKeynote, isModerator } = req.body;
    const user = await Speaker.findByPk(speakerId);
    const session = await Session.findByPk(sessionId);
    if (!session || !user) return next(new AppError("One of entries not found!", 404));
    await SpeakerSessions.create({sessionId, speakerId, isKeynote, isModerator});
    return res.status(200).json({ msg: "OK" });
});

exports.getUsers = catchAsync(async (req, res, next) => {
    const {limit = 20, page = 1} = req.query;
    const offset = limit * (page - 1);
    const ids = [];
    const user_ids = await SpeakerSessions.findAll({where: {sessionId: req.params.id}, attributes: ['speakerId'], raw: true});
    for(var i = 0; i<user_ids.length; i++){
        ids.push(user_ids[i].userId);
    }
    const attributes = ['id', 'firstName', 'lastName', 'avatar', 'email'];
    const {count, rows} = await Speaker.findAndCountAll({where: {id: {[Op.in]: ids}}, attributes, limit, offset});
    return res.status(200).json({count, data: rows});
});

exports.remove = catchAsync(async (req, res, next) => {
    const {sessionId, speakerId} = req.body;
    const speaker_session = await SpeakerSessions.findOne({ where: {sessionId: sessionId, speakerId: speakerId} })
    if (!speaker_session) return next(new AppError("This entry not found", 404));
    await speaker_session.destroy();
    return res.status(200).json({ msg: "OK" });
});