const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const sharp = require('sharp');
const uuid = require('uuid');
const { Gallery } = require('../../../models');
const { deleteFile, deleteFiles } = require('../../../utils/file');

exports.getGalleries = catchAsync(async (req, res, next) => {
    const { limit = 20, page = 1, eventId } = req.query;
    const offset = limit * page - limit;
    var where = {};
    if (eventId) where.eventId = eventId;
    const order = [['orderNumber', 'ASC']];
    const attributes = { exclude: ['createdAt', 'updatedAt', 'images'] };
    const { count, rows } = await Gallery.findAndCountAll({ where, limit, offset, attributes, order });
    return res.status(200).json({ count, data: rows });
});

exports.getOne = catchAsync(async (req, res, next) => {
    const gallery = await Gallery.findByPk(req.params.id);
    if (!gallery) return next(new AppError("This gallery not found!", 404));
    return res.status(200).send(gallery);
});
exports.createGallery = catchAsync(async (req, res, next) => {
    const gallery = await Gallery.create(req.body);
    return res.status(201).send(gallery);
});
exports.updateGallery = catchAsync(async (req, res, next) => {
    const gallery = await Gallery.findByPk(req.params.id);
    if (!gallery) return next(new AppError("This gallery not found!", 404));
    await gallery.update(req.body);
    return res.status(200).send(gallery);
});
exports.deleteGallery = catchAsync(async (req, res, next) => {
    const gallery = await Gallery.findByPk(req.params.id);
    if (!gallery) return next(new AppError("This gallery not found!", 404));
    if (gallery.cover) deleteFile(gallery.cover);
    if (gallery.images) deleteFiles(gallery.images);
    await gallery.destroy();
    return res.status(200).send(gallery);
});
exports.uploadGalleryImages = catchAsync(async (req, res, next) => {
    let { images } = req.body;
    let files = req.files || {};
    let gallery = await Gallery.findByPk(req.params.id);
    if (!gallery) return next(new AppError("Gallery not found", 404));

    // validate images from client data body
    if (typeof images !== "undefined" || Object.values(files).length) {
        if (!Array.isArray(images)) images = [images].filter((e) => e);

        // trash files
        let fileTrash = gallery.images.filter((e) => !images.includes(e));
        deleteFiles(fileTrash);

        let _images = Object.values(files);
        // perfect place to image limitation

        let img_path_list = [];
        for (let img of _images) {
            let img_path = `./public/gallery/images/${uuid.v4()}.webp`;

            await sharp(img.data).toFormat("webp").webp().toFile(img_path);
            img_path_list.push(img_path);
        }
        images = [...images, ...img_path_list];
    }

    await gallery.update({ images });

    return res.status(200).json({ msg: "Uploaded" });
});

exports.uploadCover = catchAsync(async (req, res, next) => {
    if (!req.files || !req.files.images)
        return next(new AppError("Provide Image", 404));

    const gallery = await Gallery.findByPk(req.params.id);

    if (!gallery) return next(new AppError("Gallery not found ", 404));
    if (gallery.cover) deleteFile(gallery.cover);

    const filename = `${uuid.v4()}.webp`;
    const cover = `./public/gallery/covers/${filename}`;
    await sharp(req.files.images.data)
        .toFormat("webp")
        .webp()
        .toFile(cover);

    await gallery.update({ cover });
    return res.status(201).json({ msg: "Image uploaded successfully" });
});

exports.deleteGalleryImage = catchAsync(async (req, res, next) => {
    const gallery = await Gallery.findByPk(req.params.id);
    if (!gallery) return next(new AppError("This store does not exists"));
    let images = gallery.images.filter((e) => e != req.body.img);
    deleteFile(req.body.img);
    await gallery.update({ images: images });
    return res.status(200).send("successfully deleted");
});