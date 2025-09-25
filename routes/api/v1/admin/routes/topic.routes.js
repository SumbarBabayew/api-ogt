const router = require('express').Router();
const {
    addTopic,
    deleteTopic,
    getAllTopics,
    getOneTopic,
    updateTopic
} = require('../../../../../controllers/v1/admin/topic.controller');
router.get('/', getAllTopics);
router.get('/:id', getOneTopic);
router.post('/', addTopic);
router.post('/delete/:id',deleteTopic);
router.patch('/:id', updateTopic);
module.exports = router;