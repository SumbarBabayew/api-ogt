const router = require('express').Router();
const {
    addNotification,
    deleteNotification,
    editNotification,
    getAllNotifications,
    getNotification,
    uploadNotificationImage
} = require('../../../../../controllers/v1/admin/notification.controller');
router.post('/', addNotification)
router.post('/delete/:id', deleteNotification);
router.patch('/edit/:id', editNotification);
router.get('/', getAllNotifications);
router.get('/:id', getNotification);
router.post('/image/:id', uploadNotificationImage);
module.exports = router;