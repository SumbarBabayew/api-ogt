const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { ParticipantCompany, ParticipantCompanyCategories, ParticipanyCategory } = require('../../../models');
const { deleteFile } = require('../../../utils/file');
const uuid = require('uuid');
const sharp = require('sharp');
const { search_company } = require('../../../utils/search_body');
exports.getAll = catchAsync(async (req, res, next) => {
    var { limit = 20, page = 1, keyword } = req.query;
    const offset = limit * (page - 1);
    var where = {};
    var attributes = { exclude: ['createdAt', 'updatedAt'] };
    var order = [['orderNumber', 'ASC']];
    if (limit > 90) { 
        attributes = ['id', 'nameEn']; order = [['nameEn', 'ASC']] 
    }
    // if (categoryId) where.participantCategoryId = parseInt(categoryId);
    if (keyword) where = search_company(keyword);
    if (limit == '') limit = 20;
    const { count, rows } = await ParticipantCompany.findAndCountAll({ where, order, limit, offset, attributes });
    return res.status(200).json({ count, data: rows });
})

exports.getOne = catchAsync(async (req, res, next) => {
    const participant = await ParticipantCompany.findByPk(req.params.id);
    if (!participant) return next(new AppError("This participant not found", 404));
    return res.status(200).send(participant);
});

exports.create = catchAsync(async (req, res, next) => {
    console.log(req.body);
    const participant = await ParticipantCompany.create(req.body);
    return res.status(201).send(participant);
});

exports.update = catchAsync(async (req, res, next) => {
    const participant = await ParticipantCompany.findByPk(req.params.id);
    if (!participant) return next(new AppError("This participant not found", 404));
    await participant.update(req.body);
    return res.status(200).send(participant);
});

exports.remove = catchAsync(async (req, res, next) => {
    const participant = await ParticipantCompany.findByPk(req.params.id);
    if (!participant) return next(new AppError("This participant not found", 404));
    if (participant.image) deleteFile(participant.image);
    await participant.destroy();
    await ParticipantCompanyCategories.destroy({ where: { participantCompanyId: req.params.id } });
    return res.status(200).json({ msg: "Deleted" });
});

exports.uploadParticipantImage = catchAsync(async (req, res, next) => {
    if (!req.files.images)
        return next(new AppError("Please provide speaker Image", 404));
    const participant = await ParticipantCompany.findOne({ where: { id: req.params.id } });
    if (!participant) return next(new AppError("participant  not found ", 404));
    if (participant.image) deleteFile(participant.image);
    const image = `./public/participants/${uuid.v4()}.webp`;
    await sharp(req.files.images.data)
        .toFormat("webp")
        .webp()
        .toFile(image);

    await participant.update({ image });

    return res.status(201).send("Image Uploaded Successfully");
});