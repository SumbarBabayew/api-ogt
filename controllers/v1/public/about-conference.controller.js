const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { AboutConference } = require('../../../models');

exports.getOne = catchAsync(async(req,res,next)=>{
    const about = await AboutConference.findOne({where: {eventId: req.params.id}});
    if(!about) return next(new AppError("This entry not found", 404));
    return res.status(200).send(about);
})