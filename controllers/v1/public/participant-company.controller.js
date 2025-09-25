const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { ParticipantCompany, ParticipantCategory, ParticipantCompanyCategories, User } = require('../../../models');
const { Op } = require('sequelize');
const { search_body, search_company } = require('../../../utils/search_body');

exports.getAll = catchAsync(async (req, res, next) => {
    const { limit = 20, offset, eventId, keyword } = req.query;
    const cats = [];
    const event_categories = await ParticipantCategory.findAll({ where: { eventId: eventId }, raw: true });
    for (var i = 0; i < event_categories.length; i++) {
        cats.push(event_categories[i].id);
    }
    const ids = [];

    const companies = await ParticipantCompanyCategories.findAll({ where: { participantCategoryId: { [Op.in]: cats } }, attributes: ['participantCompanyId'], raw: true });
    console.log(companies);
    for (var j = 0; j < companies.length; j++) {
        ids.push(companies[j].participantCompanyId);
    }
    var where = {};
    where.id = { [Op.in]: ids };
    if (keyword) where = search_company(keyword, { id: { [Op.in]: ids } });
    const { count, rows } = await ParticipantCompany.findAndCountAll({where, limit, offset });
    return res.status(200).json({ count, data: rows });
})

exports.getOne = catchAsync(async (req, res, next) => {
    const participant = await ParticipantCompany.findByPk(req.params.id);
    if (!participant) return next(new AppError("This participant not found", 404));
    const users = await User.findAll({ where: { participantCompanyId: req.params.id }, attributes: ['id', 'firstName', 'lastName', 'position', 'avatar', 'email'] });
    participant.setDataValue("team", users);
    return res.status(200).send(participant);
});

exports.getByCustomId = catchAsync(async(req,res,next)=>{
    const {customId} = req.body;
    const company = await ParticipantCompany.findOne({where: {customId}});
    if(!company) return next(new AppError('This entry not found', 404));
    console.log(company);
    return res.status(200).send(company);
})