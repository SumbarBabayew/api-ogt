const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { ParticipantCategory, ParticipantCompany, ParticipantCompanyCategories } = require('../../../models');
const { Op } = require('sequelize');

exports.getAll = catchAsync(async (req, res, next) => {
    const { limit = 20, offset, eventId, isExhibitor } = req.query;
    const attributes = { exclude: ['createdAt', 'updatedAt'] };
    const order = [['orderNumber', 'ASC']];
    var where = {};
    if (eventId) where.eventId = eventId;
    const ids = new Set();

    if (isExhibitor) {
        const company_categories = await ParticipantCompanyCategories.findAll({ where: { isExhibitor: true }, raw: true });
        console.log(company_categories);
        for (var i = 0; i < company_categories.length; i++) {
            ids.add(company_categories[i]['participantCategoryId']);
        }
        where.id = { [Op.in]: [...ids] };
    }
    // const include = [{ model: ParticipantCompany, as: "companies", attributes, order }];
    const { count, rows } = await ParticipantCategory.findAndCountAll({ where, limit, offset, attributes, order });
    return res.status(200).json({ count, data: rows });
});

exports.getOne = catchAsync(async (req, res, next) => {
    const { isExhibitor } = req.query;
    var where = {};
    if (isExhibitor) where.isExhibitor = isExhibitor;
    where.participantCategoryId = req.params.id;
    const list = await ParticipantCompanyCategories.findAll({ where, attributes: ['participantCompanyId'], raw: true });
    const ids = [];
    for (var i = 0; i < list.length; i++) {
        ids.push(list[i]['participantCompanyId']);
    }

    const companies = await ParticipantCompany.findAll({ where: { id: { [Op.in]: ids } }, attributes: { exclude: ['createdAt', 'updatedAt', 'infoEn', 'infoRu', 'infoX'] } });
    return res.status(200).send(companies);
})