const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { CulturalProgramRequest } = require('../../../models');
const { mailto } = require('../../../utils/mailer')
exports.create = catchAsync(async (req, res, next) => {
    // req.body.userId = req.user.id;
    const culturalProgramRequest = await CulturalProgramRequest.create(req.body);
    // const flight = await AvailableFlight.findOne({ where: req.body.flightId, include: [{ model: FlightCountry, as: 'start' }, { model: FlightCountry, as: 'destination' }] })
    const message = `
    Firstname: ${req.body.firstName}
    Lastname: ${req.body.lastName}
    Email: ${req.body.email}
    Company: ${req.body.company}
    `;
    //FUCK:
    //MAIL:leili.malikova@tef-turkmenistan.com
    // mailto('leili.malikova@tef-turkmenistan.com', `Flight request no: ${culturalProgramRequest.id}\n${message}`);
    return res.status(201).send(culturalProgramRequest);
});