// const catchAsync = require('../../../utils/catchAsync');
// const AppError = require('../../../utils/appError');
// const { Topic, Speaker } = require('../../../models');

// exports.getAllTopics = catchAsync(async (req, res, next) => {
//     const { limit, offset } = req.query;
//     const include = [{model: Speaker, as: "speaker", attributes: ["nameEn"]}]
//     const { count, rows } = await Topic.findAndCountAll({ limit, offset, include });
//     return res.status(200).json({ count, data: rows });
// })

// exports.getOneTopic = catchAsync(async (req, res, next) => {
//     const topic = await Topic.findOne({ where: { id: req.params.id }, include: [{ model: Speaker, as: "speaker", attributes: { exclude: ['descriptionTm', 'descriptionRu', 'descriptionEn'] } }] });
//     if (!topic) return next(new AppError("Topic not found", 404));
//     return res.status(200).send(topic);
// });

// exports.addTopic = catchAsync(async (req, res, next) => {
//     const topic = await Topic.create(req.body);
//     return res.status(201).send(topic);
// });

// exports.updateTopic = catchAsync(async (req, res, next) => {
//     const topic = await Topic.findByPk(req.params.id);
//     if (!topic) return next(new AppError("Topic not found", 404));
//     await topic.update(req.body);
//     return res.status(200).send(topic);
// })

// exports.deleteTopic = catchAsync(async (req, res, next) => {
//     const topic = await Topic.findByPk(req.params.id);
//     if (!topic) return next(new AppError("Topic not found", 404));
//     await topic.destroy();
//     return res.status(200).json({ msg: "Deleted" });
// })