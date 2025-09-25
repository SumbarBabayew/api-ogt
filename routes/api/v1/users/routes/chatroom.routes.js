const router = require('express').Router();
const { getAll, getOne, create, remove, uploadImage } = require('../../../../../controllers/v1/user/chatroom.controller');
const {getAllMessages} = require('../../../../../controllers/v1/user/chatroom-message.controller')
router.get('/', getAll);
router.get('/:id', getOne);
router.get('/messages/:id', getAllMessages);
router.post('/', create);
router.post('/delete/:id', remove);
router.post('/image/:id', uploadImage);
module.exports = router;