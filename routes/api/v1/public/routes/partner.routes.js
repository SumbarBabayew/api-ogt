const router = require('express').Router();
const {
    getAll
} = require('../../../../../controllers/v1/public/partner.controller');
router.get('/', getAll);
module.exports = router;