// routes/question.routes.js

const router = require('express').Router();
const controller = require('../../../../../controllers/v1/public/question-to-speak.controller');



// PATCH /api/public/questions/:id/mark-answered
router.patch('/:id/mark-answered', controller.markAsAnswered); // ✅ PATCH, не GET

// Слушатель отправляет вопрос
router.post('/', controller.sendQuestion);


router.get('/test', (req, res) => res.json({ ok: true }));



// Спикер получает список вопросов
router.get('/:speakerId/:eventId', controller.getQuestionsForSpeaker);

module.exports = router;
