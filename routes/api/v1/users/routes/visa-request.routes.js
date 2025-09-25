const router = require('express').Router();
const {
    create,
    uploadAvatar,
    uploadPassports
} = require('../../../../../controllers/v1/user/visa-request.controller');

router.post('/', create);
router.post('/photo/:id', uploadAvatar);
router.post('/passports/:id', uploadPassports);

module.exports = router;