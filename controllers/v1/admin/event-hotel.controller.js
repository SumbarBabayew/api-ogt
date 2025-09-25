const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { Hotel, Event, EventHotels } = require('../../../models');
const { Op } = require('sequelize');

exports.addHotelToEvent = catchAsync(async (req, res, next) => {
    const { hotelId, eventId } = req.body;
    const hotel = await Hotel.findOne({ where: { id: hotelId } });
    const event = await Event.findOne({ where: { id: eventId } });
    if (!hotel || !event) return next(new AppError("One of entries not found", 404));
    await EventHotels.create({ hotelId, eventId });
    return res.status(200).json({ msg: "OK" });
});

exports.getHotels = catchAsync(async (req, res, next) => {
    const { limit = 20, page = 1 } = req.query;
    const offset = limit * (page - 1);
    const ids = [];
    const hotel_ids = await EventHotels.findAll({ where: { eventId: req.params.id }, attributes: ['hotelId'], raw: true });
    for (var i = 0; i < hotel_ids.length; i++) {
        ids.push(hotel_ids[i].hotelId);
    }
    const { count, rows } = await Hotel.findAndCountAll({ where: { id: { [Op.in]: ids } }, limit, offset });
    return res.status(200).json({ count, data: rows });
});

exports.remove = catchAsync(async (req, res, next) => {
    const { hotelId, eventId } = req.body;
    const event_hotel = await EventHotels.findOne({ where: { hotelId: hotelId, eventId: eventId } });
    if (!event_hotel) return next(new AppError("One of entries not found", 404));
    await event_hotel.destroy();
    return res.status(200).json({ msg: "OK" });
})