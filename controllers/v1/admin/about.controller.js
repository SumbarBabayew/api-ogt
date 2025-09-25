const catchAsync = require("../../../utils/catchAsync");
const { AboutUs } = require("../../../models");

exports.getAboutUs = catchAsync(async (req, res) => {
  const aboutus = await AboutUs.findOne();
  return res.status(200).send(aboutus);
});

exports.editAboutUs = catchAsync(async (req, res, next) => {
  const aboutus = await AboutUs.findOne();
  await aboutus.update(req.body);

  return res.status(200).send(aboutus);
});
