const router = require('express').Router();
const {
    getAll,
    getOne,
    create,
    remove,
    update,
} = require('../../../../../controllers/v1/admin/warning-text.controller');
router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', create);
router.patch('/:id', update);
router.post('/delete/:id', remove);
module.exports = router;