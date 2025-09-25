const router = require('express').Router();
const {
    getAll, getOne, createRoom, update, remove, uploadImages
} = require('../../../../../controllers/v1/admin/hotel-room.controller');
router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', createRoom);
router.post('/delete/:id', remove);
router.patch('/:id', update);
router.post('/image/:id', uploadImages);
module.exports = router;