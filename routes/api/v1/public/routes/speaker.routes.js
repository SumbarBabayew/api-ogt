const router = require('express').Router();
const {
    getAllSpeakers,
    getOneSpeaker
} = require('../../../../../controllers/v1/public/speaker.controller');

router.get('/', getAllSpeakers);
router.get('/:id', getOneSpeaker);

module.exports = router;