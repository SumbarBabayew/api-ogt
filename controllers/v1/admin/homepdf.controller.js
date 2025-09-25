const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { HomePdf } = require('../../../models');
const { deleteFile } = require('../../../utils/file');
const sharp = require('sharp');
const uuid = require('uuid');

exports.getAllPdfs = catchAsync(async (req, res, next) => {
    const { limit = 20, page = 1 } = req.query;
    const offset = limit * page - limit;
    const attributes = { exclude: ['createdAt', 'updatedAt'] };
    const order = [['orderNumber', 'ASC']]
    const { count, rows } = await HomePdf.findAndCountAll({ limit, offset, attributes, order });
    return res.status(200).json({ count, data: rows });
})

exports.getOne = catchAsync(async (req, res, next) => {
    const pdf = await HomePdf.findByPk(req.params.id);
    if (!pdf) return next(new AppError("This pdf not found", 404));
    return res.status(200).send(pdf);
});
exports.create = catchAsync(async (req, res, next) => {
    const pdf = await HomePdf.create(req.body);
    return res.status(200).send(pdf);
})
exports.update = catchAsync(async (req, res, next) => {
    const pdf = await HomePdf.findByPk(req.params.id);
    if (!pdf) return next(new AppError("This pdf not found", 404));
    await pdf.update(req.body);
    return res.status(200).send(pdf);
});

exports.remove = catchAsync(async (req, res, next) => {
    const pdf = await HomePdf.findByPk(req.params.id);
    if (!pdf) return next(new AppError("This pdf not found", 404));
    if(pdf.image) deleteFile(pdf.image);
    await pdf.destroy();
    return res.status(200).json({ msg: "Deleted" });
});

exports.uploadImage = catchAsync(async (req, res, next) => {
    if (!req.files.images)
        return next(new AppError("Please provide pdf Image", 404));

    const pdf = await HomePdf.findByPk(req.params.id);
    if (!pdf) return next(new AppError("This pdf not found", 404));
    if (pdf.image) deleteFile(pdf.image);

    const image = `./public/pdf/${uuid.v4()}.webp`;
    await sharp(req.files.images.data)
        .toFormat("webp")
        .webp({ quality: 60 })
        .toFile(image);

    await pdf.update({ image });

    return res.status(201).json({ msg: "Image Uploaded Successfully" });
});