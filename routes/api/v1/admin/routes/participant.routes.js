const router = require('express').Router();
const {
    create,
    getAll,
    getOne,
    remove,
    update,
    uploadParticipantImage
} = require('../../../../../controllers/v1/admin/participant.controller')

router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', create);
router.post('/delete/:id', remove);
router.patch('/:id', update);
router.post('/image/:id', uploadParticipantImage);

module.exports = router;