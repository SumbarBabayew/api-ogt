const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { Feedback } = require('../../../models');

exports.getAllFeedbacks = catchAsync(async (req, res, next) => {
    const { limit = 20, offset } = req.query;
    var where = {};
    where.isVisible = true;
    const { count, rows } = await Feedback.findAndCountAll({ where, limit, offset });
    return res.status(200).json({ count, data: rows });
});

exports.getOneFeedback = catchAsync(async (req, res, next) => {
    const feedback = await Feedback.findByPk(req.params.id);
    if (!feedback) return next(new AppError("This feedback not found", 404));
    return res.status(200).send(feedback);
});

exports.create = catchAsync(async (req, res, next) => {
    req.body.isVisible = false;
    const feed = await Feedback.create(req.body);
    if (req.user.avatar && req.user.avatar != "") {
        const uploadsDirPath = path.join(__dirname, "../public");
        let destination = path.join(uploadsDirPath, "feedbacks/" + req.user.avatar.split('/')[req.user.avatar.split('/').length]);
        fs.copyFile(req.user.avatar, "copied_file.txt", (err) => {
            if (err) {
                console.log("Error Found:", err);
            }
            else {

                // Get the current filenames
                // after the function
                // getCurrentFilenames();
                // console.log("\nFile Contents of copied_file:",
                //     fs.readFileSync("copied_file.txt", "utf8"));
            }
        });
    }
    return res.status(201).send(feed);
})