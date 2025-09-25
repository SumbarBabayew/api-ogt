const router = require('express').Router();
const {
    getAll, getOne, create, edit, remove
} = require('../../../../../controllers/v1/admin/about-conference.controller');
router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', create);
router.patch('/:id',edit);
router.post('/delete/:id', remove);

module.exports = router;