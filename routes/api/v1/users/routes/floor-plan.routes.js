const router = require('express').Router();
const {
    getFloorPlan
} = require('../../../../../controllers/v1/admin/floor-plan.controller')
router.get('/', getFloorPlan);
module.exports = router;