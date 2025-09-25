const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { Feedback } = require('../../../models');
const uuid = require('uuid');
const sharp = require('sharp');
const { deleteFile } = require('../../../utils/file');

exports.getAllFeedbacks = catchAsync(async(req,res,next)=>{
    const {limit = 20, page = 1} = req.query;
    const offset = limit * page - limit;
    const {count, rows } = await Feedback.findAndCountAll({limit, offset});
    return res.status(200).json({count, data: rows});
});

exports.getOneFeedback = catchAsync(async(req,res,next)=>{
    const feedback = await Feedback.findByPk(req.params.id);
    if(!feedback) return next(new AppError("This feedback not found", 404));
    return res.status(200).send(feedback);
});

exports.addFeedback = catchAsync(async(req,res,next)=>{
    const feedback = await Feedback.create(req.body);
    return res.status(200).send(feedback);
});

exports.updateFeedback = catchAsync(async(req,res,next)=>{
    const feedback = await Feedback.findByPk(req.params.id);
    if(!feedback) return next(new AppError("This feedback not found", 404));
    await feedback.update(req.body);
    return res.status(200).send(feedback);
});

exports.deleteFeedback = catchAsync(async(req,res,next)=>{
    const feedback = await Feedback.findByPk(req.params.id);
    if(!feedback) return next(new AppError("This feedback not found", 404));
    if(feedback.image) deleteFile(feedback.image);
    await feedback.destroy();
    return res.status(200).send(feedback);
});

exports.uploadFeedbackImage = catchAsync(async (req, res, next) => {
    if (!req.files || !req.files.images)
      return next(new AppError("Provide Image", 404));
  
    const feedback = await Feedback.findByPk(req.params.id);
  
    if (!feedback) return next(new AppError("feedback not found ", 404));
    if (feedback.image) deleteFile(feedback.image);
  
    const filename = `${uuid.v4()}.webp`;
    const image = `./public/feedbacks/${filename}`;
    await sharp(req.files.images.data)
      .toFormat("webp")
      .webp()
      .toFile(image);
    
    await feedback.update({ image });
    return res.status(201).json({ msg: "Image uploaded successfully" });
  });