const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const {WarningText} = require('../../../models');

exports.getAll = catchAsync(async(req,res,next)=>{
    const {limit = 20, page = 1} = req.query;
    const offset = limit * (page - 1);
    const {count, rows} = await WarningText.findAndCountAll({limit, offset});
    return res.status(200).json({count, data: rows});
});
exports.getOne = catchAsync(async(req,res,next)=>{
    const text = await WarningText.findByPk(req.params.id);
    if(!text) return next(new AppError("This entry not found!", 404));
    return res.status(200).send(text);
});
exports.create = catchAsync(async(req,res,next)=>{
    const text = await WarningText.create(req.body);
    return res.status(201).send(text);
})
exports.update = catchAsync(async(req,res,next)=>{
    const text = await WarningText.findByPk(req.params.id);
    if(!text) return next(new AppError("This entry not found!", 404));
    await text.update(req.body);
    return res.status(200).send(text);
});

exports.remove = catchAsync(async(req,res,next)=>{
    const text = await WarningText.findByPk(req.params.id);
    if(!text) return next(new AppError("This entry not found!", 404));
    await text.destroy();
    return res.status(200).send(text);
})