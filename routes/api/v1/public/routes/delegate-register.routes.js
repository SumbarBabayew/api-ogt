const router = require('express').Router();
const {
    register,
} = require('../../../../../controllers/v1/public/delegate-register.controller');
router.post('/', register);

module.exports = router;