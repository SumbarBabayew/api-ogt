const router = require('express').Router();
const {
    create,
    getAll,
    getOne,
    update,
    remove,
    uploadParticipantImage
} = require('../../../../../controllers/v1/admin/participant-company.controller');
router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', create);
router.patch('/:id', update);
router.post('/delete/:id', remove);
router.post('/image/:id', uploadParticipantImage);
module.exports = router;