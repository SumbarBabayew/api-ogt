const router = require('express').Router();
const { postMessage } = require('../../../../../controllers/v1/public/contact-us.controller')
router.post('/', postMessage);
module.exports = router;