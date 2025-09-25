const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { Transfer, TransferFeature } = require('../../../models');
const attributes = { exclude: ['createdAt', 'updatedAt'] };

exports.getAll = catchAsync(async (req, res, next) => {
    const { limit = 20, offset } = req.query;
    const include = [{ model: TransferFeature, as: 'features', attributes }];
    const order = [['orderNumber', 'asc']];
    const { count, rows } = await Transfer.findAndCountAll({ limit, offset, include, attributes, order, distinct: true });
    return res.status(200).json({ count, data: rows });
});

exports.getOne = catchAsync(async (req, res, next) => {
    const include = [{ model: TransferFeature, as: 'features', attributes }];
    const transfer = await Transfer.findOne({ where: { id: req.params.id }, include, attributes });
    if (!transfer) return next(new AppError("This entry not found!", 404));
    return res.status(200).send(transfer);
});