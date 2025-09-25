// Получить все вопросы (с полной инфой)
const db = require('../../../models');
const { Question, User, Speaker, Event } = db;

exports.getQuestionsByEvent = async (req, res) => {
  try {
    const eventId = parseInt(req.params.eventId);
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const offset = (page - 1) * limit;

    if (!Number.isInteger(eventId)) {
      return res.status(400).json({ error: 'Invalid eventId' });
    }

    const questions = await Question.findAndCountAll({
      where: { eventId },
      order: [['createdAt', 'DESC']],
      limit,
      offset,
      attributes: [
        'id', 'fromUserId', 'fromFullName', 'fromEmail',
        'toSpeakerId', 'content', 'isAnswered', 'isVisible', 'eventId',
        'createdAt', 'updatedAt', 'toSpeakerName', 'eventName'
      ],
    });

    res.status(200).json({
      data: questions.rows,
      count: questions.count,
      page,
      totalPages: Math.ceil(questions.count / limit), 
    });
  } catch (error) {
    console.error('Admin getQuestionsByEvent error:', error);
    res.status(500).json({ error: 'Failed to fetch questions' });
  }
};


// Удалить вопрос
exports.deleteQuestion = async (req, res) => {
  try {
    const question = await Question.findByPk(req.params.id);
    if (!question) return res.status(404).json({ error: 'Question not found' });

    await question.destroy();
    res.status(200).json({ message: 'Question deleted' });
  } catch (error) {
    console.error('Admin deleteQuestion error:', error);
    res.status(500).json({ error: 'Failed to delete question' });
  }
};

// Обновить видимость вопроса
exports.setVisibility = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { isVisible } = req.body;

    const question = await Question.findByPk(id);
    if (!question) return res.status(404).json({ error: 'Question not found' });

    question.isVisible = !!isVisible;
    await question.save();

    res.status(200).json({ message: 'Visibility updated', question });
  } catch (error) {
    console.error('Admin setVisibility error:', error);
    res.status(500).json({ error: 'Failed to update visibility' });
  }
};
