const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { QuestionAnswer } = require('../../../models');

exports.getAll = catchAsync(async (req, res, next) => {
    const { limit = 20, page = 1, eventId } = req.query;
    const offset = limit * page - limit;
    var where = {};
    if(eventId) where.eventId = eventId;
    const { count, rows } = await QuestionAnswer.findAndCountAll({ where, limit, offset });
    return res.status(200).json({ count, data: rows });
})

exports.getOne = catchAsync(async (req, res, next) => {
    const question_answer = await QuestionAnswer.findByPk(req.params.id);
    if (!question_answer) return next(new AppError("This question_answer not found", 404));
    return res.status(200).send(question_answer);
});

exports.create = catchAsync(async (req, res, next) => {
    delete req.body.id;
    const question_answer = await QuestionAnswer.create(req.body);
    return res.status(200).send(question_answer);
});

exports.update = catchAsync(async (req, res, next) => {
    const question_answer = await QuestionAnswer.findByPk(req.params.id);
    if (!question_answer) return next(new AppError("This question_answer not found", 404));
    await question_answer.update(req.body);
    return res.status(200).send(question_answer);
});

exports.remove = catchAsync(async (req, res, next) => {
    const question_answer = await QuestionAnswer.findByPk(req.params.id);
    if (!question_answer) return next(new AppError("This question_answer not found", 404));
    await question_answer.destroy();
    return res.status(200).json({ msg: "Deleted" });
});
