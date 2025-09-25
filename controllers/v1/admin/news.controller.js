const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { News } = require('../../../models');
const uuid = require('uuid');
const sharp = require('sharp');

exports.getAllNews = catchAsync(async (req, res, next) => {
    const { limit, page } = req.query;
    const offset = limit * (page -1);
    var order = [['createdAt','desc']];
    const { count, rows } = await News.findAndCountAll({ limit, offset, order });
    return res.status(200).json({ count, data: rows });
})

exports.getOneNews = catchAsync(async (req, res, next) => {
    const result = await News.findByPk(req.params.id);
    if (!result) return next(new AppError("This news not found", 404));
    return res.status(200).send(result);
});

exports.createNews = catchAsync(async(req,res,next)=>{
  const news = await News.create(req.body);
  return res.status(201).send(news);
})

exports.updateNews = catchAsync(async (req, res, next) => {
    const result = await News.findByPk(req.params.id);
    if (!result) return next(new AppError("This news not found", 404));
    await result.update(req.body);
    return res.status(200).send(result);
});

exports.deleteNews = catchAsync(async (req, res, next) => {
    const result = await News.findByPk(req.params.id);
    if (!result) return next(new AppError("This news not found", 404));
    await result.destroy();
    return res.status(200).send(result);
});

exports.uploadNewsImage = catchAsync(async (req, res, next) => {
    if (!req.files || !req.files.images)
      return next(new AppError("Provide Image", 404));
  
    const news = await News.findByPk(req.params.id);
  
    if (!news) return next(new AppError("News  not found ", 404));
    if (news.image) deleteFile(news.image);
    if (news.preview) deleteFile(news.preview);
  
    const filename = `${uuid.v4()}.webp`;
    const preview = `./public/news/preview/${filename}`;
    const image = `./public/news/original/${filename}`;
    await sharp(req.files.images.data)
      .toFormat("webp")
      .webp()
      .toFile(image);
  
    await sharp(req.files.images.data)
      .toFormat("webp")
      .webp({ quality: 60 })
      .toFile(preview);
  
    await news.update({ image, preview });
    return res.status(201).json({ msg: "Image uploaded successfully" });
  });
