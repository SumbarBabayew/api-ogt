const router = require('express').Router();
const { getAll, getOne } = require('../../../../../controllers/v1/public/partipant-category.controller')

router.get('/', getAll);
router.get('/:id', getOne);
module.exports = router;