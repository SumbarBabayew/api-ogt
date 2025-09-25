const router = require('express').Router()
const {
    getAll,
    getOne,
} = require('../../../../../controllers/v1/user/flight-country.controller');
router.get('/', getAll);
router.get('/:id', getOne);
module.exports = router;