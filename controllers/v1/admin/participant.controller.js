const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { Participant } = require('../../../models');
const { deleteFile } = require('../../../utils/file');
const uuid = require('uuid');
const sharp = require('sharp');

exports.getAll = catchAsync(async (req, res, next) => {
    const { limit = 20, page = 1 } = req.query;
    const offset = limit * page - limit;
    const { count, rows } = await Participant.findAndCountAll({ limit, offset });
    return res.status(200).json({ count, data: rows });
})

exports.getOne = catchAsync(async (req, res, next) => {
    const participant = await Participant.findByPk(req.params.id);
    if (!participant) return next(new AppError("This participant not found", 404));
    return res.status(200).send(participant);
});

exports.create = catchAsync(async (req, res, next) => {
    const participant = await Participant.create(req.body);
    return res.status(200).send(participant);
});

exports.update = catchAsync(async (req, res, next) => {
    const participant = await Participant.findByPk(req.params.id);
    if (!participant) return next(new AppError("This participant not found", 404));
    await participant.update(req.body);
    return res.status(200).send(participant);
});

exports.remove = catchAsync(async (req, res, next) => {
    const participant = await Participant.findByPk(req.params.id);
    if (!participant) return next(new AppError("This participant not found", 404));
    if (participant.image) deleteFile(participant.image);
    await participant.destroy();
    return res.status(200).json({ msg: "Deleted" });
});

exports.uploadParticipantImage = catchAsync(async (req, res, next) => {
    if (!req.files.images)
        return next(new AppError("Please provide speaker Image", 404));
    const participant = await Participant.findOne({ where: { id: req.params.id } });
    if (!participant) return next(new AppError("participant  not found ", 404));
    if (participant.image) deleteFile(participant.image);
    const image = `./public/participants/${uuid.v4()}.webp`;
    await sharp(req.files.images.data)
        .toFormat("webp")
        .webp()
        .toFile(image);

    await participant.update({ image });

    return res.status(201).send("Image Uploaded Successfully");
});