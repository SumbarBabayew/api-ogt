// routes/api/v1/admin/routes/questions-to-speakers.routes.js

const express = require('express');
const router = express.Router();
const controller = require('../../../../../controllers/v1/admin/questions-to-speakers.controller'); 

router.get('/event/:eventId', controller.getQuestionsByEvent);
router.delete('/:id', controller.deleteQuestion);
router.patch('/:id/visibility', controller.setVisibility);


module.exports = router;
