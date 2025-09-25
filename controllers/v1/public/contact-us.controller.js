const catchAsync = require('../../../utils/catchAsync');
const { mailto } = require('../../../utils/mailer');

exports.postMessage = catchAsync(async(req,res,next)=>{
    const {name, country, email, subject, message} = req.body;
    mailto('info@turkmen-forum.com', `Name: ${name}\nCountry:${country}\nEmail:${email}\nSubject:${subject}\nMessage:${message}`);
    return res.status(200).json({msg: "OK"});
})