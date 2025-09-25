const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { Hotel, RoomFeature } = require('../../../models');

exports.getAll = catchAsync(async (req, res, next) => {
    const { hotelId } = req.query;
    var where = {};
    if (hotelId) where.hotelId = parseInt(hotelId);
    const { count, rows } = await RoomFeature.findAndCountAll({ where });
    return res.status(200).json({ count, data: rows });
});
exports.getOne = catchAsync(async(req,res,next)=>{
    const feature = await RoomFeature.findByPk(req.params.id);
    if(!feature) return next(new AppError("This entry not found!", 404));
    return res.status(200).send(feature);
})
exports.create = catchAsync(async (req, res, next) => {
   const room_feature = await RoomFeature.create(req.body);
   return res.status(200).send(room_feature);
});

exports.remove = catchAsync(async(req,res,next)=>{
    const feature = await RoomFeature.findByPk(req.params.id);
    if(!feature) return next(new AppError("This entry not found!", 404));
    await feature.destroy();
    return res.status(200).json({msg: "Deleted"});
})