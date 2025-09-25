// controllers/question.controller.js

const db = require('../../../models');
const { Question } = db;

exports.sendQuestion = async (req, res) => {
  try {
    const requiredFields = ['fromUserId', 'fromFullName', 'fromEmail', 'toSpeakerId', 'toSpeakerName', 'content', 'eventId'];
    const missingFields = requiredFields.filter(field => !req.body[field]);

    if (missingFields.length > 0) {
      return res.status(400).json({ error: `Missing required fields: ${missingFields.join(', ')}` });
    }

    const {
      fromUserId,
      fromFullName,
      fromEmail,
      toSpeakerId,
      toSpeakerName,
      content,
      eventId,
      eventName,
    } = req.body;

    const question = await Question.create({
      fromUserId,
      fromFullName,
      fromEmail,
      toSpeakerId,
      toSpeakerName,
      content,
      eventId,
      eventName,
      isAnswered: false // по умолчанию
    });

    res.status(201).json({ message: 'Question sent successfully', question });
  } catch (error) {
    console.error('sendQuestion error:', error);
    res.status(500).json({ error: 'Failed to send question' });
  }
};

exports.markAsAnswered = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).json({ error: 'Invalid question ID' });
    }

    const question = await Question.findByPk(id);
    if (!question) {
      return res.status(404).json({ error: 'Question not found' });
    }

    question.isAnswered = true;
    await question.save();

    res.status(200).json({ message: 'Marked as answered successfully' });
  } catch (error) {
    console.error('markAsAnswered error:', error);
    res.status(500).json({ error: 'Failed to update question status' });
  }
};

exports.getQuestionsForSpeaker = async (req, res) => {
  try {
    const speakerId = parseInt(req.params.speakerId);
    const eventId = parseInt(req.params.eventId);

    if (!Number.isInteger(speakerId) || !Number.isInteger(eventId)) {
      return res.status(400).json({ error: 'Invalid speakerId or eventId' });
    }

    // ✅ получаем только видимые вопросы
    const questions = await Question.findAll({
      where: {
        toSpeakerId: speakerId,
        eventId: eventId,
        isVisible: true
      },
      order: [['createdAt', 'DESC']] // свежие сверху
    });

    res.status(200).json(questions);
  } catch (error) {
    console.error('getQuestionsForSpeaker error:', error);
    res.status(500).json({ error: 'Failed to fetch questions' });
  }
};







