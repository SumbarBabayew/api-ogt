const router = require('express').Router();
const {
    getAll,
    getOne,
    create,
    remove,
    update,
    uploadOnboardingImage
} = require('../../../../../controllers/v1/admin/onboarding.controller');

router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', create);
router.patch('/:id', update);
router.post('/delete/:id', remove);
router.post('/image/:id', uploadOnboardingImage);

module.exports = router;