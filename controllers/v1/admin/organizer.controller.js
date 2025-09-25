const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { Organizer } = require('../../../models');
const uuid = require('uuid');
const sharp = require('sharp');
const { deleteFile } = require('../../../utils/file');

exports.getAll = catchAsync(async(req,res,next)=>{
    const {limit = 20, page = 1} = req.query;
    const offset = limit * page - limit;
    const {count, rows } = await Organizer.findAndCountAll({limit, offset});
    return res.status(200).json({count, data: rows});
});

exports.getOne = catchAsync(async(req,res,next)=>{
    const organizer = await Organizer.findByPk(req.params.id);
    if(!organizer) return next(new AppError("This organizer not found", 404));
    return res.status(200).send(organizer);
});

exports.create = catchAsync(async(req,res,next)=>{
    const organizer = await Organizer.create(req.body);
    return res.status(200).send(organizer);
});

exports.update = catchAsync(async(req,res,next)=>{
    const organizer = await Organizer.findByPk(req.params.id);
    if(!organizer) return next(new AppError("This organizer not found", 404));
    await organizer.update(req.body);
    return res.status(200).send(organizer);
});

exports.remove = catchAsync(async(req,res,next)=>{
    const organizer = await Organizer.findByPk(req.params.id);
    if(!organizer) return next(new AppError("This organizer not found", 404));
    if(organizer.image) deleteFile(organizer.image);
    await organizer.destroy();
    return res.status(200).send(organizer);
});

exports.uploadImage = catchAsync(async (req, res, next) => {
    if (!req.files || !req.files.images)
      return next(new AppError("Provide Image", 404));
  
    const organizer = await Organizer.findByPk(req.params.id);
  
    if (!organizer) return next(new AppError("organizer not found ", 404));
    if (organizer.image) deleteFile(organizer.image);
  
    const filename = `${uuid.v4()}.webp`;
    const image = `./public/organizers/${filename}`;
    await sharp(req.files.images.data)
      .toFormat("webp")
      .webp()
      .toFile(image);
    
    await organizer.update({ image });
    return res.status(201).json({ msg: "Image uploaded successfully" });
  });