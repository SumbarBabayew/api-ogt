const { AccomodationRequest, Hotel } = require("../../../models");
const catchAsync = require("../../../utils/catchAsync");
const {mailto} = require('../../../utils/mailer');
exports.create = catchAsync(async (req, res, next) => {
    // req.body.userId = req.user.id;
    const request = await AccomodationRequest.create(req.body);
    const hotel = await Hotel.findByPk(req.body.hotelId);
    const message = `
    Firstname: ${req.body.firstName}
    Lastname: ${req.body.lastName}
    Phone: ${req.body.phone}
    Email: ${req.body.email}
    Company: ${req.body.company}
    CheckInDate: ${req.body.checkInDate}
    CheckOutDate: ${req.body.checkOutDate}
    Hotel: ${hotel.nameEn}
    `;
    //FUCK:
    //MAIL: leili.malikova@tef-turkmenistan.com
    // mailto('leili.malikova@tef-turkmenistan.com', `Accomodation request no: ${request.id}\n${message}`);
    return res.status(201).send(request);
})