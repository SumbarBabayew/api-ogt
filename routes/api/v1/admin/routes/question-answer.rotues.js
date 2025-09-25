const router = require('express').Router();
const {
    create,
    getAll,
    getOne,
    remove,
    update,
} = require('../../../../../controllers/v1/admin/question-answer.controller')

router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', create);
router.post('/delete/:id', remove);
router.patch('/:id', update);

module.exports = router;