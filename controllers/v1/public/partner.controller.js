const catchAsync = require('../../../utils/catchAsync');
const {Partner} = require('../../../models');

exports.getAll = catchAsync(async(req,res,next)=>{
    const {limit, offset} = req.query;
    const attributes = {exclude: ['createdAt', 'updatedAt']};
    const {count, rows} = await Partner.findAndCountAll({limit, offset, attributes});
    return res.status(200).json({count, data: rows});
})