const router = require('express').Router();
const {
    addHotelToEvent,
    getHotels,
    remove
} = require('../../../../../controllers/v1/admin/event-hotel.controller');

router.post('/', addHotelToEvent);
router.get('/:id', getHotels);
router.post('/delete', remove);

module.exports = router;