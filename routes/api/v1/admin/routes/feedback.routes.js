const router = require('express').Router();
const {
    addFeedback,
    deleteFeedback,
    getAllFeedbacks,
    getOneFeedback,
    updateFeedback,
    uploadFeedbackImage
} = require('../../../../../controllers/v1/admin/feedback.controller');
router.get('/', getAllFeedbacks);
router.get('/:id', getOneFeedback);
router.post('/', addFeedback);
router.patch('/:id', updateFeedback);
router.post('/delete/:id', deleteFeedback);
router.post('/image/:id', uploadFeedbackImage);
module.exports = router;