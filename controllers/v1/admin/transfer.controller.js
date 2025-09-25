const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { Transfer, TransferFeature } = require('../../../models');
const { deleteFile } = require('../../../utils/file');
const uuid = require('uuid');
const sharp = require('sharp');
exports.getAll = catchAsync(async (req, res, next) => {
    const { limit = 20, page = 1 } = req.query;
    const offset = limit * (page - 1);
    const order = [['orderNumber', 'asc']];
    const { count, rows } = await Transfer.findAndCountAll({ limit, offset, order });
    return res.status(200).json({ count, data: rows });
});

exports.getOne = catchAsync(async (req, res, next) => {
    const include = [{ model: TransferFeature, as: 'features' }];
    const transfer = await Transfer.findOne({ where: { id: req.params.id }, include });
    if (!transfer) return next(new AppError("This entry not found!", 404));
    return res.status(200).send(transfer);
});
exports.create = catchAsync(async (req, res, next) => {
    const transfer = await Transfer.create(req.body);
    return res.status(201).send(transfer);
});

exports.update = catchAsync(async (req, res, next) => {
    const transfer = await Transfer.findOne({ where: { id: req.params.id } });
    if (!transfer) return next(new AppError("This entry not found!", 404));
    await transfer.update(req.body);
    return res.status(200).send(transfer);
});

exports.remove = catchAsync(async (req, res, next) => {
    const transfer = await Transfer.findOne({ where: { id: req.params.id } });
    if (!transfer) return next(new AppError("This entry not found!", 404));
    await transfer.destroy();
    return res.status(200).json({ msg: "Deleted" });
});

exports.upload = catchAsync(async (req, res, next) => {
    if (!req.files.images)
        return next(new AppError("Please provide speaker Image", 404));
    const transfer = await Transfer.findOne({ where: { id: req.params.id } });
    if (!transfer) return next(new AppError("transfer  not found ", 404));
    if (transfer.image) deleteFile(transfer.image);
    const image = `./public/transfers/${uuid.v4()}.webp`;
    await sharp(req.files.images.data)
        .toFormat("webp")
        .webp()
        .toFile(image);

    await transfer.update({ image });

    return res.status(201).send("Image Uploaded Successfully");
});