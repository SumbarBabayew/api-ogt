const router = require('express').Router();


router.use("/app-config", require('./routes/app-config.routes'));
router.use("/onboardings", require('./routes/onboarding.routes'));
//EVENTS
router.use("/events", require('./routes/event.routes'));
router.use("/agendas", require('./routes/agenda.routes'));
router.use("/speakers", require('./routes/speaker.routes'));
router.use("/sessions", require('./routes/session.routes'));
//INFORMATIONS
router.use("/about-conference", require('./routes/about-conference.routes'));
router.use("/warning-desk", require('./routes/warning-text.routes'));
router.use("/question-answers", require('./routes/question-answer.rotues'));
router.use("/upcoming-events", require('./routes/upcoming-event.routes'));
router.use("/contact-us", require('./routes/contact-us.routes'));


router.use("/feedbacks", require('./routes/feedback.routes'));
router.use("/notifications", require('./routes/notification.routes'));
router.use("/news", require('./routes/news.routes'));
router.use("/galleries", require('./routes/gallery.routes'));
router.use("/home-pdf", require('./routes/homepdf.routes'));
router.use("/floor-plan", require('./routes/floor-plan.routes'));
//FLIGHTS
router.use("/flights", require('./routes/flight.routes'));

//AIRLINES
router.use("/flight-request", require('./routes/flight-request.routes'));
router.use("/flight-countries", require('./routes/flight-country.routes'));
router.use("/available-flights", require('./routes/available-flight.routes'));
//ACCOMODATION
// router.use("/hotels", protect, require('./routes/hotel.routes'));
//VISA
router.use("/visa-request", require('./routes/visa-request.routes'));
//ACCOMODATION
router.use("/hotels", require('./routes/hotel.routes'));
router.use("/hotel-rooms", require('./routes/hotel-room.routes'));
router.use("/accomodation-request", require('../users/routes/accomodation.routes'));
//TRANSFERS
router.use("/transfers", require('./routes/transfer.routes'));
router.use("/transfer-request", require('./routes/transfer-request.routes'));
//CULTURAL PROGRAM REQUEST
router.use("/cultural-program-request", require('./routes/cultural-program-request.routes'));
//Participant list
router.use("/participant-list", require('./routes/participant-list.routes'));
router.use("/participant-companies", require('./routes/participant-company.routes'));
//Delegate registration
router.use("/delegate-register", require('./routes/delegate-register.routes'));
//Guramalar
router.use("/organizers", require('./routes/organizer.routes'));
router.use("/partners", require('./routes/partner.routes'));
router.use("/participants", require('./routes/participant-company.routes'));
//Questions to Speaker
router.use("/questions-to-speak", require('./routes/questions-to-speak.routes'));


module.exports = router;
