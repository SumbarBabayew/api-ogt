const { Banner } = require("../../../models");
const sharp = require("sharp");
const AppError = require("../../../utils/appError");
const catchAsync = require("../../../utils/catchAsync");
const { deleteFile, uploadSingleImage } = require("../../../utils/file");
const uuid = require("uuid");
exports.getAllBanners = catchAsync(async (req, res, next) => {
  const { count, rows } = await Banner.findAndCountAll();
  return res.status(200).json({ count, data: rows });
});

exports.getBanner = catchAsync(async (req, res, next) => {
  const banners = await Banner.findOne({ where: { id: req.params.id } });
  return res.status(200).send(banners);
});

exports.addBanner = catchAsync(async (req, res, next) => {
  const newBanner = await Banner.create(req.body);
  return res.status(201).send(newBanner);
});

exports.editBanner = catchAsync(async (req, res, next) => {
  const banner = await Banner.findOne({ where: { id: req.params.id } });

  if (!banner)
    return next(new AppError("Banner did not found with that ID", 404));

  const { link, bannerType } = req.body;
  if (typeof link !== "string")
    return next(new AppError("Invalid Credentials", 400));

  await banner.update({ link, bannerType });

  return res.status(200).send(banner);
});

exports.deleteBanner = catchAsync(async (req, res, next) => {
  const banner = await Banner.findOne({ where: { id: req.params.id } });
  if (!banner) return next(new AppError("Banner not found", 404));
  // if (banner.image) deleteFile(`public/admin/banners/${banner.uuid}.webp`);
  if (banner.image) deleteFile(banner.image);
  await banner.destroy();
  return res.status(200).send("Successfully Deleted");
});

exports.uploadBannerImage = catchAsync(async (req, res, next) => {
  if (!req.files.images)
    return next(new AppError("Please provide banner Image", 404));
  const banner = await Banner.findOne({ where: { id: req.params.id } });
  if (!banner) return next(new AppError("Banner  not found ", 404));
  const filepath = `public/admin/banners/${uuid.v4()}.webp`;
  await sharp(req.files.images.data)
    .toFormat("webp")
    .webp({ quality: 60 })
    .toFile(filepath);

  await banner.update({ image: filepath });

  return res.status(201).send("Image Uploaded Successfully");
});
