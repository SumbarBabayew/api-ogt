const router = require('express').Router();
const {
    create,
    getAll,
    getOne,
    remove,
    update
} = require('../../../../../controllers/v1/admin/visa-request.controller');
router.post('/', create);
router.get('/', getAll);
router.get('/:id', getOne);
router.post('/delete/:id', remove);
router.patch('/:id', update);
module.exports = router;