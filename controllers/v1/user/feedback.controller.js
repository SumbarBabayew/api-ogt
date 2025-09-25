const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { Feedback } = require('../../../models');
const fs = require('fs');
const path = require('path');
exports.create = catchAsync(async (req, res, next) => {
    req.body.isVisible = false;
    const feed = await Feedback.create(req.body);
    if (req.user.avatar && req.user.avatar != "") {
        const uploadsDirPath = path.join(__dirname, "../../../public");
        const filename = req.user.avatar.split('/')[req.user.avatar.split('/').length - 1];
        let destination = path.join(uploadsDirPath, "feedbacks/" + filename);
        console.log(destination, "upload");

        fs.copyFile(req.user.avatar, destination, async(err) => {
            if (err) {
                console.log("Error Found:", err);
            }
            else {
                console.log("Uploaded super");
                const image = "./public/feedbacks/" + filename;
                await feed.update({image});
            }
        });
    }
    return res.status(201).send(feed);
})