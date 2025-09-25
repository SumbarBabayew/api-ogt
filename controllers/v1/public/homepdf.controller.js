const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { HomePdf } = require('../../../models');

exports.getAllPdfs = catchAsync(async (req, res, next) => {
    const { limit, offset } = req.query;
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