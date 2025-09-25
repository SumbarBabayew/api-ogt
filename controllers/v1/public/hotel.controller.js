const { Hotel, RoomFeature, EventHotels } = require("../../../models");
const AppError = require("../../../utils/appError");
const catchAsync = require("../../../utils/catchAsync");
const { Op } = require("sequelize");

exports.getAll = catchAsync(async (req, res, next) => {
  const { limit = 20, offset, eventId } = req.query;
  const include = [{ model: RoomFeature, as: 'features' }];
  // const attributes = { exclude: ['updatedAt', 'createdAt'] };
  const ids = [];
  const event_hotels = await EventHotels.findAll({ where: { eventId: eventId }, raw: true });
  for (var i = 0; i < event_hotels.length; i++) {
    ids.push(event_hotels[i].hotelId);
  }
  const { count, rows } = await Hotel.findAndCountAll({
    where: {id: {[Op.in]: ids}},
    limit,
    offset,
    // attributes,
    include,
    order: [["createdAt", "desc"]],
  });
  return res.status(200).json({ count, data: rows });
});

exports.getOne = catchAsync(async (req, res, next) => {
  const include = [{ model: RoomFeature, as: 'features' }];
  const hotel = await Hotel.findOne({ where: { id: req.params.id }, include });
  if (!hotel) return next(new AppError("This entry not found", 404));
  return res.status(200).send(hotel);
})