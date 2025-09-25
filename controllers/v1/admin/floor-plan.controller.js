const { FloorPlan, Event } = require("../../../models");
const sharp = require("sharp");
const uuid = require('uuid');
const AppError = require("../../../utils/appError");
const catchAsync = require("../../../utils/catchAsync");
const { deleteFile } = require("../../../utils/file");

exports.getAll = catchAsync(async (req, res, next) => {
    const { limit = 20, page = 1 } = req.query;
    const offset = limit * (page - 1);
    const include = [{ model: Event, as: 'event', attributes: ['id', 'name'] }];
    const { count, rows } = await FloorPlan.findAndCountAll({ limit, offset, include });
    return res.status(200).json({ count, data: rows });
});

exports.getFloorPlan = catchAsync(async (req, res, next) => {
    const plan = await FloorPlan.findOne({ where: { id: req.params.id } });
    return res.status(200).send(plan || {});
});

exports.create = catchAsync(async (req, res, next) => {
    if (!req.body.eventId) return next(new AppError("Please provide eventId"));
    const found = await FloorPlan.findOne({ where: { eventId: req.body.eventId } });
    if (!found) {
        const about = await FloorPlan.create(req.body);
        return res.status(201).send(about);
    } else {
        await found.update(req.body);
    }
    return res.status(201).send(found);
});

exports.updateFloorPlan = catchAsync(async (req, res, next) => {
    const plan = await FloorPlan.findByPk(req.params.id);
    if(!plan) return next(new AppError("This entry not found!", 404));
    await plan.update(req.body);
    return res.status(200).send(plan || {});
});
exports.remove = catchAsync(async (req, res, next) => {
    const plan = await FloorPlan.findByPk(req.params.id);
    await plan.destroy(req.body);
    if (plan.image) deleteFile(plan.image);
    return res.status(200).json({ "msg": "Delete" });
});
exports.uploadPlanEnImage = catchAsync(async (req, res, next) => {
    if (!req.files || !req.files.images)
        return next(new AppError("Provide Image", 404));

    const plan = await FloorPlan.findByPk(req.params.id);

    if (!plan) return next(new AppError("plan  not found ", 404));
    if (plan.imageEn) deleteFile(plan.imageEn);

    const filename = `${uuid.v4()}.webp`;
    const image = `./public/floorplan/${filename}`;
    await sharp(req.files.images.data)
        .toFormat("webp")
        .webp()
        .toFile(image);

    await plan.update({ imageEn: image });
    return res.status(201).json({ msg: "Image uploaded successfully" });
});

exports.uploadPlanRuImage = catchAsync(async (req, res, next) => {
    if (!req.files || !req.files.images)
        return next(new AppError("Provide Image", 404));

    const plan = await FloorPlan.findByPk(req.params.id);

    if (!plan) return next(new AppError("plan  not found ", 404));
    if (plan.imageRu) deleteFile(plan.imageRu);

    const filename = `${uuid.v4()}.webp`;
    const image = `./public/floorplan/${filename}`;
    await sharp(req.files.images.data)
        .toFormat("webp")
        .webp()
        .toFile(image);

    await plan.update({ imageRu: image });
    return res.status(201).json({ msg: "Image uploaded successfully" });
});

exports.uploadPlanXImage = catchAsync(async (req, res, next) => {
    if (!req.files || !req.files.images)
        return next(new AppError("Provide Image", 404));

    const plan = await FloorPlan.findByPk(req.params.id);

    if (!plan) return next(new AppError("plan  not found ", 404));
    if (plan.imageX) deleteFile(plan.imageX);

    const filename = `${uuid.v4()}.webp`;
    const image = `./public/floorplan/${filename}`;
    await sharp(req.files.images.data)
        .toFormat("webp")
        .webp()
        .toFile(image);

    await plan.update({ imageX: image });
    return res.status(201).json({ msg: "Image uploaded successfully" });
});