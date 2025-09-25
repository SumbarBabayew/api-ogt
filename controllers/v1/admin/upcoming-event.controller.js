const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { UpcomingEvent } = require('../../../models');
const { deleteFile } = require('../../../utils/file');
const uuid = require('uuid');
const sharp = require('sharp');

exports.getAll = catchAsync(async (req, res, next) => {
    const { limit = 20, page = 1 } = req.query;
    const offset = limit * page - limit;
    const { count, rows } = await UpcomingEvent.findAndCountAll({ limit, offset });
    return res.status(200).json({ count, data: rows });
})

exports.getOne = catchAsync(async (req, res, next) => {
    const upcoming = await UpcomingEvent.findByPk(req.params.id);
    if (!upcoming) return next(new AppError("This upcoming not found", 404));
    return res.status(200).send(upcoming);
});

exports.create = catchAsync(async (req, res, next) => {
    const upcoming = await UpcomingEvent.create(req.body);
    return res.status(200).send(upcoming);
});

exports.update = catchAsync(async (req, res, next) => {
    const upcoming = await UpcomingEvent.findByPk(req.params.id);
    if (!upcoming) return next(new AppError("This upcoming not found", 404));
    await upcoming.update(req.body);
    return res.status(200).send(upcoming);
});

exports.remove = catchAsync(async (req, res, next) => {
    const upcoming = await UpcomingEvent.findByPk(req.params.id);
    if (!upcoming) return next(new AppError("This upcoming not found", 404));
    if (upcoming.image) deleteFile(upcoming.image);
    await upcoming.destroy();
    return res.status(200).json({ msg: "Deleted" });
});

exports.uploadImage = catchAsync(async (req, res, next) => {
    if (!req.files.images)
        return next(new AppError("Please provide speaker Image", 404));
    const upcoming = await UpcomingEvent.findOne({ where: { id: req.params.id } });
    if (!upcoming) return next(new AppError("upcoming  not found ", 404));
    if (upcoming.image) deleteFile(upcoming.image);
    const image = `./public/upcomings/${uuid.v4()}.webp`;
    await sharp(req.files.images.data)
        .toFormat("webp")
        .webp()
        .toFile(image);

    await upcoming.update({ image });

    return res.status(201).send("Image Uploaded Successfully");
});