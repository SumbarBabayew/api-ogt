const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const {News} = require('../../../models');

exports.getAllNews = catchAsync(async(req,res,next)=>{
    const attributes = ['id', 'preview', 'titleRu', 'titleEn', 'createdAt'];
    const {limit, offset} = req.body;
    const order = [["createdAt","DESC"]];
    const {count, rows} = await News.findAndCountAll({limit, offset, attributes,order});
    return res.status(200).json({count, data: rows});
});

exports.getOne = catchAsync(async(req,res,next)=>{
    const result = await News.findByPk(req.params.id);
    if(!result) return next(new AppError("This news not found", 404));
    return res.status(200).send(result);
})
