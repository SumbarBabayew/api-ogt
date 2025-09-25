const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { AppConfig } = require('../../../models');
const uuid = require('uuid');
const sharp = require('sharp');
const { deleteFile } = require('../../../utils/file');
exports.get = catchAsync(async (req, res, next) => {
  const config = await AppConfig.findOne();
  return res.status(200).send(config || {});
});

exports.update = catchAsync(async (req, res, next) => {
  const config = await AppConfig.findOne();
  console.log(req.body, config);
  await config.update(req.body);
  return res.status(200).send(config);
});

exports.uploadLogo = catchAsync(async (req, res, next) => {
  if (!req.files.images)
    return next(new AppError("Please provide speaker Image", 404));
  const config = await AppConfig.findOne();
  if (!config) return next(new AppError("config  not found ", 404));
  if (config.logo) deleteFile(config.logo);
  const filepath = `./public/configs/${uuid.v4()}.webp`;
  await sharp(req.files.images.data)
    .toFormat("webp")
    .webp()
    .toFile(filepath);

  await config.update({ logo: filepath });

  return res.status(201).send("Image Uploaded Successfully");
});

exports.uploadBanner = catchAsync(async (req, res, next) => {
  if (!req.files.images)
    return next(new AppError("Please provide speaker Image", 404));
  const config = await AppConfig.findOne();
  if (!config) return next(new AppError("config  not found ", 404));
  if (config.banner) deleteFile(config.banner);
  const filepath = `./public/configs/${uuid.v4()}.webp`;
  await sharp(req.files.images.data)
    .toFormat("webp")
    .webp()
    .toFile(filepath);

  await config.update({ banner: filepath });

  return res.status(201).send("Image Uploaded Successfully");
});