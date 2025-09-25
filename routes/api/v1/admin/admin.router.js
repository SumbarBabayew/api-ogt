const router = require("express").Router();
const {
  login,
  protect,
  updateMe,
} = require("../../../../controllers/v1/admin/admin.controller");
router.post("/login", login);
router.post("/update-me", protect, updateMe);

router.use("/app-config", protect, require("./routes/app-config.routes"));
router.use("/onboardings", protect, require('./routes/onboarding.routes'));
//EVENTS & MANY TO MANY RELATIONSHIPS
router.use("/events", protect, require("./routes/event.routes"));
router.use("/event-hotels", protect, require('./routes/event-hotel.routes')); //HOTEL CAN BE BELONG TO MANY EVENTS
//INFORMATIONS
router.use("/about-conference", protect, require("./routes/about-conference.routes"));
router.use("/warning-desk", protect, require("./routes/warning-text.routes"));
router.use("/upcoming-events", protect, require("./routes/upcoming-event.routes"));
router.use("/question-answers", protect, require("./routes/question-answer.rotues"));

router.use("/floor-plans", protect, require("./routes/floor-plan.routes"));
router.use('/home-pdf', protect, require('./routes/homepdf.routes'));
router.use("/notifications", protect, require("./routes/notification.routes"));
router.use("/galleries", protect, require('./routes/gallery.routes'));
router.use("/feedbacks", protect, require('./routes/feedback.routes'));
router.use("/users", protect, require("./routes/user.routes"));
//[PARTICIPANT_CATEGORY, PARTICIPANT_COMPANY]
router.use('/participant-categories', protect, require('./routes/participant-category.routes')); 
router.use('/participant-companies', protect, require('./routes/participant-company.routes'));
router.use('/category-companies', protect, require('./routes/category-company.routes')); //ONE COMPANY CAN BE BELONG TO MULTIPLE CATEGORIES
// [SESSIONS, SPEAKERS, TOPICS, AGENDA]
router.use('/session-speakers', protect, require('./routes/session-speaker.routes'));
router.use('/sessions', protect, require("./routes/session.routes"));
router.use("/speakers", protect, require("./routes/speaker.routes"));
router.use("/agendas", protect, require("./routes/agenda.routes"));
// router.use("/topics", protect, require('./routes/topic.routes'));
router.use("/news", protect, require("./routes/news.routes"));
router.use("/organizers", protect, require('./routes/organizer.routes'));
router.use("/partners", protect, require("./routes/partner.routes"));
router.use("/participants", protect, require("./routes/participant.routes"));
//All important functions
router.use("/delegate-register", protect, require("./routes/delegate-register.routes"));
router.use("/visa-request", protect, require("./routes/visa-request.routes"));
//AIRLINES
router.use("/flight-countries", protect, require("./routes/flight-country.routes"));
router.use("/available-flights", protect, require("./routes/available-flight.routes"));
router.use("/flight-request", protect, require("./routes/flight-request.routes"));
//ACCOMODATION
router.use("/hotels", protect, require("./routes/hotel.routes"));
router.use("/hotel-rooms", protect, require("./routes/hotel-room.routes"));
router.use("/room-features", protect, require("./routes/room-feature.routes"));
router.use("/accomodation-request", protect, require("./routes/accomodation.routes"));
//TRANSFERS
router.use("/transfers", protect, require("./routes/transfer.routes"));
router.use("/transfer-features", protect, require("./routes/transfer-feature.routes"));
router.use("/transfer-request", protect, require('./routes/transfer-request.routes'));
//CULTURAL PROGRAM
router.use("/cultural-program-request", protect, require("./routes/cultural-program-request.routes"));
//CHATS
router.use("/chatrooms", protect, require("./routes/chatroom.routes"));
router.use("/chatroom-users", protect, require("./routes/chatroom-user.routes"));
//QUESTIONSTOSPEAKERS
router.use('/questions-to-speak', protect, require('./routes/questions-to-speakers.routes'));

module.exports = router;