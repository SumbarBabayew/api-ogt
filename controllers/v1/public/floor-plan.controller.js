const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { FloorPlan } = require('../../../models');

exports.getOne = catchAsync(async (req, res, next) => {
    const plan = await FloorPlan.findOne({ where: { eventId: req.params.id } });
    if (!plan) return next(new AppError("This entry not found", 404));
    return res.status(200).send(plan);
})