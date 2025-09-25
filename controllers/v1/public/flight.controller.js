const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { AvailableFlight, FlightCountry } = require('../../../models');

exports.getAll = catchAsync(async (req, res, next) => {
    const attributes = { exclude: ['createdAt', 'updatedAt'] };
    const include = [{ model: FlightCountry, as: "start", attributes }, { model: FlightCountry, as: "destination", attributes }];
    const flights = await AvailableFlight.findAll({  include, attributes });
    var arrivals = [];
    var departures = [];
    flights.forEach(el => {
        if(el.start.code == 'ASB'){
            departures.push(el);
        }else{
            arrivals.push(el);
        }
    });
    return res.status(200).json({arrivals, departures});
});

exports.getOne = catchAsync(async (req, res, next) => {
    const flight = await AvailableFlight.findOne({ where: { id: req.params.id } });
    if (!flight) return next(new AppError("This entry not found!"));
    return res.status(200).send(flight);
});