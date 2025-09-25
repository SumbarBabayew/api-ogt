const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { QuestionAnswer } = require('../../../models');

exports.getAll = catchAsync(async (req, res, next) => {
    const { limit = 20, offset, eventId } = req.query;
    var where = {};
    where.eventId = eventId;
    const { count, rows } = await QuestionAnswer.findAndCountAll({ where, limit, offset });
    return res.status(200).json({ count, data: rows });
})

exports.getOne = catchAsync(async (req, res, next) => {
    const question_answer = await QuestionAnswer.findByPk(req.params.id);
    if (!question_answer) return next(new AppError("This question_answer not found", 404));
    return res.status(200).send(question_answer);
});