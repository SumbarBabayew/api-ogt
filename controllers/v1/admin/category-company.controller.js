const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { ParticipantCategory, ParticipantCompany, ParticipantCompanyCategories } = require('../../../models');
const { Op } = require('sequelize');

exports.addToCategory = catchAsync(async (req, res, next) => {
    console.log('This is', req.body);
    const { participantCategoryId, participantCompanyId, isExhibitor } = req.body;
    const participant_company_category = await ParticipantCompanyCategories.create({ participantCategoryId, participantCompanyId, isExhibitor });
    return res.status(200).send(participant_company_category);
});

exports.getCompanies = catchAsync(async (req, res, next) => {
    console.log(req.query);
    const { limit = 20, page = 1 } = req.query;
    const offset = limit * (page - 1);
    const ids = [];
    const company_ids = await ParticipantCompanyCategories.findAll({ where: { participantCategoryId: req.params.id }, raw: true });
    for (var i = 0; i < company_ids.length; i++) {
        ids.push(company_ids[i].participantCompanyId);
    }
    const { count, rows } = await ParticipantCompany.findAndCountAll({ where: { id: { [Op.in]: ids } }, limit, offset, order:[['nameEn', 'ASC']] });
    return res.status(200).json({ count, data: rows });
});

exports.removeFromCategory = catchAsync(async (req, res, next) => {
    const { participantCategoryId, participantCompanyId } = req.body;
    var where = {};
    where.participantCategoryId = participantCategoryId;
    where.participantCompanyId = participantCompanyId;
    const participant_company_category = await ParticipantCompanyCategories.findOne({ where });
    if (!participant_company_category) return next(new AppError("This entry not found", 404));
    await participant_company_category.destroy();
    return res.status(200).json({ msg: "Deleted" });
})