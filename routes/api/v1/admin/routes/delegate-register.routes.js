const router = require('express').Router();
const {
    getAll,
    getOne,
    edit,
    remove,
    create
} = require('../../../../../controllers/v1/admin/delegate-register.controller');

router.get('/', getAll);
router.post('/', create);
router.patch('/:id',edit);
router.get('/:id', getOne);
router.post('/delete/:id', remove);

module.exports = router;
