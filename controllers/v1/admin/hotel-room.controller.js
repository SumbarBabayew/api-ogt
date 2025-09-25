const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const sharp = require('sharp');
const uuid = require('uuid');
const { HotelRoom, Hotel } = require('../../../models');
const { deleteFile, deleteFiles } = require('../../../utils/file');

exports.createRoom = catchAsync(async (req, res, next) => {
    const room = await HotelRoom.create(req.body);
    return res.status(201).send(room);
});
exports.getAll = catchAsync(async (req, res, next) => {
    const { limit = 20, page = 1, hotelId } = req.query;
    const offset = limit * (page - 1);
    var where = {};
    if (hotelId) where.hotelId = hotelId;
    const include = [{model: Hotel, as: 'hotel', attributes: ['id', 'nameEn']}];
    const { count, rows } = await HotelRoom.findAndCountAll({ limit, offset, include });
    return res.status(200).json({ count, data: rows });
})

exports.getOne = catchAsync(async (req, res, next) => {
    const room = await HotelRoom.findByPk(req.params.id);
    if (!room) return next(new AppError("This entry not found!", 404));
    return res.status(200).send(room);
});
exports.update = catchAsync(async (req, res, next) => {
    const room = await HotelRoom.findByPk(req.params.id);
    if (!room) return next(new AppError("This entry not found", 404));
    await room.update(req.body);
    return res.status(200).send(room);
})
exports.remove = catchAsync(async (req, res, next) => {
    const room = await HotelRoom.findByPk(req.params.id);
    if (!room) return next(new AppError("This entry not found", 404));
    await room.destroy();
    return res.status(200).json({ msg: "Deleted" });
});

exports.uploadImages = catchAsync(async (req, res, next) => {
    let { images } = req.body;
    let files = req.files || {};
    let room = await HotelRoom.findByPk(req.params.id);
    if (!room) return next(new AppError("This entry not found!", 404));

    // validate images from client data body
    if (typeof images !== "undefined" || Object.values(files).length) {
        if (!Array.isArray(images)) images = [images].filter((e) => e);

        // trash files
        let fileTrash = room.images.filter((e) => !images.includes(e));
        deleteFiles(fileTrash);

        let _images = Object.values(files);
        // perfect place to image limitation

        let img_path_list = [];
        for (let img of _images) {
            let img_path = `./public/hotels/rooms/${uuid.v4()}.webp`;

            await sharp(img.data).toFormat("webp").webp().toFile(img_path);
            img_path_list.push(img_path);
        }
        images = [...images, ...img_path_list];
    }

    await room.update({ images });

    return res.status(200).json({ msg: "Uploaded" });
});