const router = require('express').Router();
const {
    getAllNotifications,
    getNotification
} = require('../../../../../controllers/v1/public/notification.controller');

router.get('/', getAllNotifications);
router.get('/:id', getNotification);

module.exports = router;