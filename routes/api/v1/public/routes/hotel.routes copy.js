const router = require('express').Router();
const {
    getAll
} = require('../../../../../controllers/v1/user/hotel.controller');
router.get('/', getAll);
module.exports = router;