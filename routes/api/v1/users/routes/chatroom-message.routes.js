const router = require('express').Router();
const {getAllMessages, uploadMedia, removeMessage } = require('../../../../../controllers/v1/user/chatroom-message.controller');

router.get('/:id', getAllMessages);
router.post('/media/:id', uploadMedia); //id = chatroomId
router.post('/delete/:id', removeMessage);

module.exports = router;