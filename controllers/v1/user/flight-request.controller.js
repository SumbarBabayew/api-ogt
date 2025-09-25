const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { FlightRequest, AvailableFlight, FlightCountry } = require('../../../models');
const { mailto } = require('../../../utils/mailer')
exports.create = catchAsync(async (req, res, next) => {
    // req.body.userId = req.user.id;
    const flightRequest = await FlightRequest.create(req.body);
    const flight = await AvailableFlight.findOne({ where: req.body.flightId, include: [{ model: FlightCountry, as: 'start' }, { model: FlightCountry, as: 'destination' }] })
    console.log(req.body);
    const message = `
    Firstname: ${req.body.firstName}
    lastname: ${req.body.lastName}
    Birthdate: ${req.body.birthDate}
    Nationality: ${req.body.nationality}
    Passport number: ${req.body.passportNumber}
    PassportExpiryDate: ${req.body.passportExpiryDate}
    Gender: ${req.body.gender}
    IsRound: ${req.body.isRound || false}
    Email: ${req.body.email}
    From: ${flight.start.nameEn}
    To: ${flight.destination.nameEn}
    Date: ${flight.departureTime}
    `;
    //FUCK:
    //MAIL:leili.malikova@tef-turkmenistan.com
    // mailto('leili.malikova@tef-turkmenistan.com', `Flight request no: ${flightRequest.id}\n${message}`);
    return res.status(201).send(flightRequest);
});