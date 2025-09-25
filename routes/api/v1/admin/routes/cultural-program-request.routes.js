const router = require('express').Router();
const {
    create,
    getAll,
    getOne,
    remove,
    update
} = require('../../../../../controllers/v1/admin/cultural-program-request.controller');

router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', create);
router.patch('/:id', update);
router.post('/delete/:id', remove);

module.exports = router;