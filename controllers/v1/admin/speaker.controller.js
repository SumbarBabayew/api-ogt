const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { Speaker, SpeakerSessions } = require('../../../models');
const uuid = require('uuid');
const sharp = require('sharp');
const { deleteFile } = require('../../../utils/file')
const { search_speaker } = require('../../../utils/search_body');
const { Op } = require('sequelize');

exports.getAllSpeakers = catchAsync(async (req, res, next) => {
  const { limit = 20, page = 1, keyword, sessionId } = req.query;
  const offset = limit * (page - 1);
  var order = [['orderNumber', 'ASC']];
  var attributes = { exclude: ['descriptionTm', 'descriptionRu', 'descriptionEn'] };
  var where = {};

  if (keyword) where = search_speaker(keyword);
  // if (sessionId) where.sessionId = parseInt(sessionId);

  if (limit > 50) {
    attributes = ['id', 'nameEn'];
    order = [['nameEn', 'ASC']];
  }
  if (sessionId) {
    console.log('I am in sessionId');
    var speakerIds = [];
    const sessions = await SpeakerSessions.findAll({ where: { sessionId: sessionId }, attributes: ['speakerId'], raw: true });
    for (var i = 0; i < sessions.length; i++) {
      speakerIds.push(sessions[i].speakerId);
    }
    // const { count, rows } = await Speaker.findAndCountAll({ where: { id: { [Op.in]: speakerIds } }, limit, offset, attributes });
    const { count, rows } = await Speaker.findAndCountAll({ where: { id: { [Op.in]: speakerIds } }, limit, offset, order, attributes });
    return res.status(200).json({ count, data: rows });
  }
  const { count, rows } = await Speaker.findAndCountAll({where, limit, offset, order, attributes });
  // const { count, rows } = await Speaker.findAndCountAll({where, limit, offset, attributes });
  return res.status(200).json({ count, data: rows });
});

exports.getOneSpeaker = catchAsync(async (req, res, next) => {
  const speaker = await Speaker.findOne({ where: { id: req.params.id } });
  if (!speaker) return next(new AppError("Speaker not found", 404));
  return res.status(200).send(speaker);
});

exports.updateSpeaker = catchAsync(async (req, res, next) => {
  const speaker = await Speaker.findByPk(req.params.id);
  if (!speaker) return next(new AppError("Speaker not found", 404));
  await speaker.update(req.body);
  return res.status(200).send(speaker);
});

exports.addSpeaker = catchAsync(async (req, res, next) => {
  const speaker = await Speaker.create(req.body);
  return res.status(201).send(speaker);
})

exports.deleteSpeaker = catchAsync(async (req, res, next) => {
  const speaker = await Speaker.findByPk(req.params.id);
  if (!speaker) return next(new AppError("Speaker not found", 404));
  if (speaker.orgLogo) deleteFile(speaker.orgLogo);
  if (speaker.image) deleteFile(speaker.image);
  await speaker.destroy();
  return res.status(200).json({ msg: "Deleted" });
});

exports.uploadSpeakerImage = catchAsync(async (req, res, next) => {
  if (!req.files.images)
    return next(new AppError("Please provide speaker Image", 404));
  const speaker = await Speaker.findOne({ where: { id: req.params.id } });
  if (!speaker) return next(new AppError("speaker  not found ", 404));
  if (speaker.image) deleteFile(speaker.image);
  const filepath = `./public/speakers/${uuid.v4()}.webp`;
  await sharp(req.files.images.data)
    .toFormat("webp")
    .webp()
    .toFile(filepath);

  await speaker.update({ image: filepath });

  return res.status(201).send("Image Uploaded Successfully");
});

exports.uploadOrgLogo = catchAsync(async (req, res, next) => {
  if (!req.files.images)
    return next(new AppError("Please provide speaker Image", 404));
  const speaker = await Speaker.findOne({ where: { id: req.params.id } });

  if (!speaker) return next(new AppError("speaker  not found ", 404));
  // if (speaker.orgLogo) deleteFile(speaker.orgLogo);
  const filepath = `./public/speakers/${uuid.v4()}_org.webp`;
  await sharp(req.files.images.data)
    .toFormat("webp")
    .webp()
    .toFile(filepath);

  await speaker.update({ orgLogo: filepath });

  return res.status(201).send("Image Uploaded Successfully");
});
