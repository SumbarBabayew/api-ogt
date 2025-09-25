const router = require('express').Router();
const {
    getAll, get, create, update, remove
} = require('../../../../../controllers/v1/admin/session.controller');
router.get('/', getAll);
router.get('/:id', get);
router.post('/', create);
router.patch('/:id', update);
router.post('/delete/:id', remove);
module.exports = router;