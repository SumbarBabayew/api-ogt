const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { Onboarding } = require('../../../models');

exports.getAll = catchAsync(async (req, res, next) => {
    const { limit = 20, offset } = req.query;
    const order = [['orderNumber', 'ASC']];
    const { count, rows } = await Onboarding.findAndCountAll({ limit, offset, order });
    return res.status(200).json({ count, data: rows });
});

exports.getOne = catchAsync(async (req, res, next) => {
    const onboarding = await Onboarding.findByPk(req.params.id);
    if (!onboarding) return next(new AppError("This entry not found!", 404));
    return res.status(200).send(onboarding);
});