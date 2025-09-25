const { Hotel, RoomFeature, EventHotels } = require("../../../models");
const sharp = require("sharp");
const AppError = require("../../../utils/appError");
const catchAsync = require("../../../utils/catchAsync");
const { deleteFile } = require("../../../utils/file");
const uuid = require('uuid');

exports.getAll = catchAsync(async (req, res, next) => {
    const { limit = 20, page = 1 } = req.query;
    const offset = limit * page - limit;

    const attributes = { exclude: ['updatedAt', 'createdAt'] };
    const { count, rows } = await Hotel.findAndCountAll({
        limit,
        offset,
        attributes,
        order: [["createdAt", "desc"]],
    });
    return res.status(200).json({ count, data: rows });
});
exports.getOne = catchAsync(async (req, res, next) => {
    const include = [{ model: RoomFeature, as: 'features' }];
    const hotel = await Hotel.findOne({
        where: { id: req.params.id },
        include,
    });
    if (!hotel) return next(new AppError("Hotel  not found ", 404));
    return res.status(200).send(hotel);
});

exports.create = catchAsync(async (req, res, next) => {
    const newHotel = await Hotel.create(req.body);
    return res.status(200).json(newHotel);
});

exports.update = catchAsync(async (req, res, next) => {
    const hotel = await Hotel.findOne({ where: { id: req.params.id } });
    if (!hotel) return next(new AppError("Hotel  not found ", 404));
    await hotel.update(req.body);

    return res.status(200).send(hotel);
});

exports.remove = catchAsync(async (req, res, next) => {
    const hotel = await Hotel.findByPk(req.params.id);

    if (!hotel) return next(new AppError("Hotel not found", 404));
    if (hotel.image) deleteFile(hotel.image);
    await EventHotels.destroy({where: {hotelId: req.params.id}});
    await hotel.destroy();

    return res.status(200).json({ msg: "Successfully Deleted" });
});

exports.uploadImage = catchAsync(async (req, res, next) => {
    if (!req.files || !req.files.images)
        return next(new AppError("Provide Image", 404));

    const hotel = await Hotel.findOne({ where: { id: req.params.id } });

    if (!hotel) return next(new AppError("Hotel  not found ", 404));
    //Delete images if exists
    if (hotel.image) deleteFile(hotel.image);

    const filename = `${uuid.v4()}.webp`;
    const image = `./public/hotels/hotels/${filename}`;
    await sharp(req.files.images.data)
        .toFormat("webp")
        .webp()
        .toFile(image);

    await hotel.update({ image });
    return res.status(201).json({ msg: "Image uploaded successfully" });
});
