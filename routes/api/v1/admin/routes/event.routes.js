const router = require('express').Router();
const {getAll, getOne, create, update, uploadBanner, uploadLogo, remove} = require('../../../../../controllers/v1/admin/event.controller');

router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', create);
router.patch('/:id', update);
router.post('/banner/:id', uploadBanner);
router.post('/logo/:id', uploadLogo);
router.post('/delete/:id', remove);


module.exports = router;