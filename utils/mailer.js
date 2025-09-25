// var nodemailer = require("nodemailer");
// require('dotenv').config()
// const ejs = require('ejs');
// const path = require('path');
// exports.mailto = (destination, text) => {
//     var transporter = nodemailer.createTransport({
//         service: 'gmail',
//         auth: {
//             user: process.env.SENDER_MAIL,
//             pass: process.env.SENDER_KEY
//         }
//     });
//     //Configure ejs
//     const templatePath = path.join(__dirname, '..', 'public/views/confirmation.ejs');
//     const logoPath = path.join(__dirname, '..', 'public/views/images/image-1.jpeg');
//     console.log(templatePath);
//     ejs.renderFile(templatePath, function(err,template){
//         if(err){
//             console.log('Error:',err);
//         }else{
//             var mailOptions = {
//                 from: process.env.SENDER_MAIL,
//                 to: destination,
//                 subject: `TEF App`,
//                 html: template,
//                 attachments:[
//                     {
//                         filename: 'image-1.jpeg',
//                         path: logoPath,
//                         cid: 'image-1',
//                         encoding: 'base64',
//                         contentDisposition: 'inline'
//                     }
//                 ]
//                 // text: text
//             };
//             transporter.sendMail(mailOptions, function (error, info) {
//                 if (error) {
//                     console.log(error);
//                 } else {
//                     console.log('Email sent: ' + info.response);
//                 }
//             });
//         }
//     })

// }

var nodemailer = require("nodemailer");
require('dotenv').config()

exports.mailto = (template) => {
    var transporter = nodemailer.createTransport({
        secure: false,
        host: 'send.one.com',
        port: 587,
        auth: {
            user: "noreply@tef-turkmenistan.com",
            pass: 'app2024**'
        }
    });
    //Configure ejs
    
    transporter.sendMail(template, function (error, info) {
        if (error) {
            console.log(error);
        } else {
            console.log('Email sent: ' + info.response);
        }
    });

}
