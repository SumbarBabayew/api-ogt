const router = require('express').Router();
const {
    getAll,
    getOne
} = require('../../../../../controllers/v1/public/upcoming-event.controller');

router.get('/', getAll);
router.get('/:id', getOne);

module.exports = router;