const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const {FlightCountry} = require('../../../models')
exports.getAll = catchAsync(async(req,res,next)=>{
    const {limit = 20, page = 1} = req.query
    const offset = limit * page - limit
    const {count, rows} = await FlightCountry.findAndCountAll({limit, offset});
    return res.status(200).json({count, data: rows});
});

exports.getOne = catchAsync(async(req,res,next)=>{
    const country = await FlightCountry.findOne({where: {id: req.params.id}});
    if(!country) return next(new AppError("This entry not found", 404));
    return res.status(200).send(country);
});