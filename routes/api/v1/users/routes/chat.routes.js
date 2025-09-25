const router = require('express').Router();
const {
    getAllUsers,
    getRoomMessages,
    uploadMedia,
    removeMessage,
} = require('../../../../../controllers/v1/user/chat.controller');

router.get('/users', getAllUsers);
router.get('/messages/:id', getRoomMessages);
router.post('/media/:id', uploadMedia); //id = to
router.post('/delete/:id', removeMessage);

module.exports = router;