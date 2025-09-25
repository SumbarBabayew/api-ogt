const router = require('express').Router();
const {
    create
} = require('../../../../../controllers/v1/user/cultural-program-request.controller');

router.post('/', create);

module.exports = router;