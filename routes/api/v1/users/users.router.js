const router = require('express').Router();
const {
    login,
    protect,
    signup
} = require('../../../../controllers/v1/user/auth.controller');

router.post('/login', login);
router.post('/register', signup);
router.use("/profile", protect, require('./routes/profile.routes'));
router.use("/users", protect, require('./routes/users.routes'));
router.use("/chat", protect, require("./routes/chat.routes"));
router.use("/chatrooms", protect, require("./routes/chatroom.routes"));
router.use("/chatroom-messages", protect, require("./routes/chatroom-message.routes"));
router.use("/chatroom-users", protect, require("./routes/chatroom-user.routes"));
router.use("/feedbacks", protect, require("./routes/feedback.routes"));
//INFO: 
// //AIRLINES
// router.use("/flight-request", protect, require('./routes/flight-request.routes'));
// router.use("/flight-countries", protect, require('./routes/flight-country.routes'));
// router.use("/available-flights", protect, require('./routes/available-flight.routes'));
// //ACCOMODATION
// router.use("/hotels", protect, require('./routes/hotel.routes'));
// router.use("/accomodation-request", protect, require('../users/routes/accomodation.routes'));

// router.use("/visa-request", protect, require('./routes/visa-request.routes'));

module.exports = router;