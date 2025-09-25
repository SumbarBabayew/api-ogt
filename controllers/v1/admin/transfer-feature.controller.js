const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { Transfer, TransferFeature } = require('../../../models');

exports.getAll = catchAsync(async (req, res, next) => {
    const { transferId } = req.query;
    var where = {};
    if (transferId) where.transferId = parseInt(transferId);
    const { count, rows } = await TransferFeature.findAndCountAll({ where });
    return res.status(200).json({ count, data: rows });
});
exports.getOne = catchAsync(async(req,res,next)=>{
    const feature = await TransferFeature.findByPk(req.params.id);
    if(!feature) return next(new AppError("This entry not found!", 404));
    return res.status(200).send(feature);
})
exports.create = catchAsync(async (req, res, next) => {
   const feature = await TransferFeature.create(req.body);
   return res.status(200).send(feature);
});

exports.remove = catchAsync(async(req,res,next)=>{
    const feature = await TransferFeature.findByPk(req.params.id);
    if(!feature) return next(new AppError("This entry not found!", 404));
    await feature.destroy();
    return res.status(200).json({msg: "Deleted"});
})