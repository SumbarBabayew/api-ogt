const router = require('express').Router();
const {get} = require('../../../../../controllers/v1/admin/app-config.controller')

router.get('/', get);

module.exports = router;