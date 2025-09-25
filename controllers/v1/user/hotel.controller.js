const { Hotel, RoomFeature } = require("../../../models");
const AppError = require("../../../utils/appError");
const catchAsync = require("../../../utils/catchAsync");

exports.getAll = catchAsync(async (req, res, next) => {
  const { limit = 20, offset } = req.query;

  const attributes = { exclude: ['updatedAt', 'createdAt'] };
  const { count, rows } = await Hotel.findAndCountAll({
    limit,
    offset,
    attributes,
    order: [["createdAt", "desc"]],
  });
  return res.status(200).json({ count, data: rows });
});

exports.getOne = catchAsync(async(req,res,next)=>{
  const include = [{model: RoomFeature, as: 'features'}];
  const hotel = await Hotel.findOne({where: {id: req.params.id}, include});
  if(!hotel) return next(new AppError("This entry not found", 404));
  return res.status(200).send(hotel);
})