const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { Agenda, Session, Speaker } = require('../../../models');

function removeDuplicates(arr) {
    return arr.filter((item,
        index) => arr.indexOf(item) === index);
}

exports.getAll = catchAsync(async (req, res, next) => {
    const { limit = 20, offset, eventId } = req.query;
    var where = {};
    if(eventId) where.eventId = eventId;
    const order = [['orderNumber', 'ASC']];
    const attributes = { exclude: ['createdAt', 'updatedAt'] };
    const include = [{ model: Session, as: 'session', attributes: ['id', 'nameEn', 'nameRu', 'nameX'] }];
    const { count, rows } = await Agenda.findAndCountAll({ where, limit, offset, attributes, order, include });
    const allAgendas = await Agenda.findAll({where, order, attributes: ['time']});
    const dates = removeDuplicates(allAgendas.map((e) => e.time.split('/')[0]));
    console.log(dates);
    return res.status(200).json({ count, dates, data: rows });
});

exports.getOne = catchAsync(async (req, res, next) => {
    const order = [['orderNumber', 'ASC']];
    const include = [{ model: Session, as: 'session' }];
    const agenda = await Agenda.findOne({ where: { id: req.params.id }, include, order });
    if (!agenda) return next(new AppError("This agenda not found", 404));
    return res.status(200).send(agenda);
});