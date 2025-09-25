const router = require('express').Router();
const {
    create,
    getAll,
    getOne,
    remove,
    update,
    uploadPartnerImage
} = require('../../../../../controllers/v1/admin/partner.controller')

router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', create);
router.post('/delete/:id', remove);
router.patch('/:id', update);
router.post('/image/:id', uploadPartnerImage);

module.exports = router;