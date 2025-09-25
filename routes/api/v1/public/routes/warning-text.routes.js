const router = require('express').Router();
const {
    getAll,
    getOne
} = require('../../../../../controllers/v1/public/warning-text.controller');

router.get('/', getAll);
router.get('/:id', getOne);

module.exports = router;