const router = require('express').Router();
const {
    create
} = require('../../../../../controllers/v1/user/transfer-request.controller');

router.post('/', create);

module.exports = router;