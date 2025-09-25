const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const {Organizer} = require('../../../models');

exports.getAll = catchAsync(async(req,res,next)=>{
    const {limit = 20, offset, type} = req.query;
    const attributes = {exclude: ['createdAt', 'updatedAt']};
    var where = {};
    if(type) where.organizerType = type;
    const {count, rows } = await Organizer.findAndCountAll({where, limit, offset, attributes});
    return res.status(200).json({count, data: rows});
});

exports.getOne = catchAsync(async(req,res,next)=>{
    const organizer = await Organizer.findByPk(req.params.id);
    if(!organizer) return next(new AppError("This organizer not found", 404));
    return res.status(200).send(organizer);
});