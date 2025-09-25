const router = require('express').Router();
const {
    get, getAll
} = require('../../../../../controllers/v1/public/session.controller');

router.get('/:id', get);

module.exports = router;