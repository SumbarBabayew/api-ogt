const catchAsync = require('./../../../utils/catchAsync');
const { Event } = require('../../../models');

exports.getAll = catchAsync(async (req, res, next) => {
    const { page = 1, limit = 20 } = req.query;
    const offset = limit * (page - 1);
    const order = [['orderNumber', 'ASC']];
    var where = {};
    where.isVisible = true;
    const { count, rows } = await Event.findAndCountAll({where, limit, offset, order });
    return res.status(200).json({ count, data: rows });
});