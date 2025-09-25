const router = require('express').Router();
const {
    getAll, getOne, create, update, remove, upload
} = require('../../../../../controllers/v1/admin/transfer.controller')

router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', create);
router.patch('/:id', update);
router.post('/delete/:id', remove);
router.post('/image/:id', upload);

module.exports = router;