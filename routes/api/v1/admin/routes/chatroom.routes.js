const router = require('express').Router();
const { getAll, getOne, create, remove, update, uploadImage } = require('../../../../../controllers/v1/admin/chatroom.controller');
router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', create);
router.patch('/:id', update);
router.post('/delete/:id', remove);
router.post('/image/:id', uploadImage);

module.exports = router;