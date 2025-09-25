const router = require('express').Router();
const {
    getOne
} = require('../../../../../controllers/v1/public/floor-plan.controller')
router.get('/:id', getOne);
module.exports = router;