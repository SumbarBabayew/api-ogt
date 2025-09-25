const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const {WarningText} = require('../../../models');

exports.getAll = catchAsync(async(req,res,next)=>{
    const {limit = 20, offset} = req.query;
    const {count, rows} = await WarningText.findAndCountAll({limit, offset});
    return res.status(200).json({count, data: rows});
});
exports.getOne = catchAsync(async(req,res,next)=>{
    const text = await WarningText.findByPk(req.params.id);
    if(!text) return next(new AppError("This entry not found!", 404));
    return res.status(200).send(text);
});