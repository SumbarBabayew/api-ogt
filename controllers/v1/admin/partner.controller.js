const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { Partner } = require('../../../models');
const { deleteFile } = require('../../../utils/file');
const uuid = require('uuid');
const sharp = require('sharp');

exports.getAll = catchAsync(async (req, res, next) => {
    const { limit = 20, page = 1 } = req.query;
    const offset = limit * page - limit;
    const order = [["orderNumber", "ASC"]];
    const { count, rows } = await Partner.findAndCountAll({ limit, offset, order });
    return res.status(200).json({ count, data: rows });
})

exports.getOne = catchAsync(async (req, res, next) => {
    const partner = await Partner.findByPk(req.params.id);
    if (!partner) return next(new AppError("This partner not found", 404));
    return res.status(200).send(partner);
});

exports.create = catchAsync(async (req, res, next) => {
    const partner = await Partner.create(req.body);
    return res.status(200).send(partner);
});

exports.update = catchAsync(async (req, res, next) => {
    const partner = await Partner.findByPk(req.params.id);
    if (!partner) return next(new AppError("This partner not found", 404));
    await partner.update(req.body);
    return res.status(200).send(partner);
});

exports.remove = catchAsync(async (req, res, next) => {
    const partner = await Partner.findByPk(req.params.id);
    if (!partner) return next(new AppError("This partner not found", 404));
    if (partner.image) deleteFile(partner.image);
    await partner.destroy();
    return res.status(200).json({ msg: "Deleted" });
});

exports.uploadPartnerImage = catchAsync(async (req, res, next) => {
    if (!req.files.images)
        return next(new AppError("Please provide speaker Image", 404));
    const partner = await Partner.findOne({ where: { id: req.params.id } });
    if (!partner) return next(new AppError("partner  not found ", 404));
    if (partner.image) deleteFile(partner.image);
    const image = `./public/partners/${uuid.v4()}.webp`;
    await sharp(req.files.images.data)
        .toFormat("webp")
        .webp()
        .toFile(image);

    await partner.update({ image });

    return res.status(201).send("Image Uploaded Successfully");
});
