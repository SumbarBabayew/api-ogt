const router = require('express').Router();
const {
    addSpeaker,
    deleteSpeaker,
    getAllSpeakers,
    getOneSpeaker,
    updateSpeaker,
    uploadSpeakerImage,
    uploadOrgLogo
} = require('../../../../../controllers/v1/admin/speaker.controller');

router.get('/', getAllSpeakers);
router.get('/:id', getOneSpeaker);
router.post('/', addSpeaker);
router.patch('/:id', updateSpeaker);
router.post('/delete/:id', deleteSpeaker);
router.post('/image/:id', uploadSpeakerImage);
router.post('/org/:id', uploadOrgLogo);

module.exports = router;