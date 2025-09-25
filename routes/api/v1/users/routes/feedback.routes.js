const router = require('express').Router();
const {
    create
} = require('../../../../../controllers/v1/user/feedback.controller');
router.post('/', create);
module.exports = router;