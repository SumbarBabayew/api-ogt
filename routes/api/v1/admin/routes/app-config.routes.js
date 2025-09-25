const router = require('express').Router();
const { get, update, uploadLogo, uploadBanner } = require('../../../../../controllers/v1/admin/app-config.controller')

router.get('/', get);
router.patch('/', update);
router.post('/logo', uploadLogo);
router.post('/banner', uploadBanner);

module.exports = router;