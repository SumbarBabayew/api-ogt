const router = require('express').Router();
const {
    getAll,
    create,
    getFloorPlan,
    updateFloorPlan,
    remove,
    uploadPlanEnImage,
    uploadPlanRuImage,
    uploadPlanXImage
} = require('../../../../../controllers/v1/admin/floor-plan.controller');

router.get('/', getAll);
router.post('/', create);
router.get('/:id', getFloorPlan);
router.patch('/:id', updateFloorPlan);
router.post('/image-en/:id', uploadPlanEnImage);
router.post('/image-ru/:id', uploadPlanRuImage);
router.post('/image-x/:id', uploadPlanXImage);
router.post('/delete/:id', remove);

module.exports = router;