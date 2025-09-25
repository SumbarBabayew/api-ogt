const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { DelegateRegister, Event } = require('../../../models');
const { mailto } = require('../../../utils/mailer')
const {registrationTemplate } = require('../../../utils/templates')
exports.register = catchAsync(async (req, res, next) => {
    const delegate = await DelegateRegister.create(req.body);
    const event = await Event.findByPk(req.body.eventId);
    if (event) {
        switch (event.orderNumber) {
            case 1:
                // mailto('martyalecarlist@gmail.com', `Delegate registration no: ${delegate.id}\n${message}`);
                mailto(registrationTemplate(event.name,
                    req.body.firstName,
                    req.body.lastName,
                    req.body.email,
                    req.body.phone,
                    req.body.position,
                    req.body.country,
                    req.body.organisation,
                    req.body.website,
                    req.body.legalAddress,
                    req.body.orgCountry,
                    req.body.orgDescription,
                    req.body.participationType,
                    req.body.participationFormat, 'martyalecarlist@gmail.com', `${event.name} registration submited`));
                break;
            case 3:
                mailto(registrationTemplate(event.name,
                    req.body.firstName,
                    req.body.lastName,
                    req.body.email,
                    req.body.phone,
                    req.body.position,
                    req.body.country,
                    req.body.organisation,
                    req.body.website,
                    req.body.legalAddress,
                    req.body.orgCountry,
                    req.body.orgDescription,
                    req.body.participationType,
                    req.body.participationFormat, 'info@ciet-turkmenistan.com', `${event.name} registration submited`));
                break;
            case 2:
                mailto(registrationTemplate(event.name,
                    req.body.firstName,
                    req.body.lastName,
                    req.body.email,
                    req.body.phone,
                    req.body.position,
                    req.body.country,
                    req.body.organisation,
                    req.body.website,
                    req.body.legalAddress,
                    req.body.orgCountry,
                    req.body.orgDescription,
                    req.body.participationType,
                    req.body.participationFormat, 'info@ittc-turkmenistan.com', `${event.name} registration submited`));
                break;
            default:
                break;
        }
    }
    return res.status(201).send(delegate);
});