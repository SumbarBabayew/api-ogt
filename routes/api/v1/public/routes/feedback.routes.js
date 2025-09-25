const router = require('express').Router();
const {
    getAllFeedbacks,
    getOneFeedback
} = require('../../../../../controllers/v1/public/feedback.controller');

router.get('/', getAllFeedbacks);
router.get('/:id', getOneFeedback);

module.exports = router;