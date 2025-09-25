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

exports.update = catchAsync(async(req,res,next)=>{
    const country = await FlightCountry.findOne({where: {id: req.params.id}});
    if(!country) return next(new AppError("This entry not found", 404));
    await country.update(req.body);
    return res.status(200).send(country);
});

exports.create = catchAsync(async(req,res,next)=>{
    const country = await FlightCountry.create(req.body);
    return res.status(201).send(country);
});

exports.remove = catchAsync(async(req,res,next)=>{
    const country = await FlightCountry.findOne({where: {id: req.params.id}});
    if(!country) return next(new AppError("This entry not found", 404));
    await country.destroy();
    return res.status(200).json({msg: "OK"});
})