const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { Onboarding } = require('../../../models');
const { deleteFile } = require('../../../utils/file');
const uuid = require('uuid');
const sharp = require('sharp');

exports.getAll = catchAsync(async (req, res, next) => {
    const { limit = 20, page = 1 } = req.query;
    const offset = limit * (page - 1);
    const { count, rows } = await Onboarding.findAndCountAll({ limit, offset });
    return res.status(200).json({ count, data: rows });
});

exports.getOne = catchAsync(async (req, res, next) => {
    const onboarding = await Onboarding.findByPk(req.params.id);
    if (!onboarding) return next(new AppError("This entry not found!", 404));
    return res.status(200).send(onboarding);
});

exports.create = catchAsync(async (req, res, next) => {
    const onboarding = await Onboarding.create(req.body);
    return res.status(201).send(onboarding);
});

exports.update = catchAsync(async (req, res, next) => {
    const onboarding = await Onboarding.findByPk(req.params.id);
    if (!onboarding) return next(new AppError("This entry not found!", 404));
    await onboarding.update(req.body);
    return res.status(200).send(onboarding);
});

exports.remove = catchAsync(async (req, res, next) => {
    const onboarding = await Onboarding.findByPk(req.params.id);
    if (!onboarding) return next(new AppError("This entry not found!", 404));
    if (onboarding.image) deleteFile(onboarding.image);
    await onboarding.destroy();
    return res.status(200).json({ msg: "Deleted" });
});

exports.uploadOnboardingImage = catchAsync(async (req, res, next) => {
    if (!req.files.images)
        return next(new AppError("Please provide speaker Image", 404));
    const onboarding = await Onboarding.findOne({ where: { id: req.params.id } });
    if (!onboarding) return next(new AppError("onboarding  not found ", 404));
    if (onboarding.image) deleteFile(onboarding.image);
    const image = `./public/onboardings/${uuid.v4()}.webp`;
    await sharp(req.files.images.data)
        .toFormat("webp")
        .webp()
        .toFile(image);

    await onboarding.update({ image });

    return res.status(201).send("Image Uploaded Successfully");
});