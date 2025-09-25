const router = require('express').Router();
const {
    create,
    getAll,
    getOne,
    remove,
    update,
    uploadImage
} = require('../../../../../controllers/v1/admin/upcoming-event.controller')

router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', create);
router.post('/delete/:id', remove);
router.patch('/:id', update);
router.post('/image/:id', uploadImage);

module.exports = router;