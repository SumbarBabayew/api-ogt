const router = require('express').Router();
const {
    create,
    getAll,
    getOne,
    update,
    remove
} = require('../../../../../controllers/v1/admin/available-flight.controller');

router.get('/', getAll);
router.post('/', create);
router.get('/:id', getOne);
router.patch('/:id', update);
router.post('/delete/:id', remove);
module.exports = router;