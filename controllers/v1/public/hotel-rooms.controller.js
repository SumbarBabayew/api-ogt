const { Hotel,HotelRoom } = require("../../../models");
const AppError = require("../../../utils/appError");
const catchAsync = require("../../../utils/catchAsync");

exports.getAll = catchAsync(async (req, res, next) => {
  const { limit = 20, offset, hotelId } = req.query;
  var where = {};
  if (hotelId) where.hotelId = hotelId;
  const include = [{model: Hotel, as: 'hotel', attributes: ['id', 'nameEn']}];
  const { count, rows } = await HotelRoom.findAndCountAll({ where, limit, offset, include });
  return res.status(200).json({ count, data: rows });
})

exports.getOne = catchAsync(async (req, res, next) => {
  const room = await HotelRoom.findByPk(req.params.id);
  if (!room) return next(new AppError("This entry not found!", 404));
  return res.status(200).send(room);
});