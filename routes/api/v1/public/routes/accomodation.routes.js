const router = require('express').Router();
const {
    create
} = require('../../../../../controllers/v1/user/accommodation.controller');

router.post('/', create);

module.exports = router;