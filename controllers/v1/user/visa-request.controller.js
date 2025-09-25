const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { VisaRequest } = require('../../../models');
const { saveFiles } = require('../../../utils/file');
const uuid = require('uuid');
const sharp = require('sharp');
const { mailto } = require('../../../utils/mailer')
exports.create = catchAsync(async (req, res, next) => {
    // req.body.userId = req.user.id;
    const visa_request = await VisaRequest.create(req.body);
    const message = `
    Firstname: ${req.body.firstName}
    Lastname: ${req.body.lastName}
    Position: ${req.body.position}
    Email: ${req.body.email}
    Phone: ${req.body.phone}
    Gender: ${req.body.gender}
    BirthDate: ${req.body.birthDate}
    BirthPlace: ${req.body.birthPlace}
    Nationality: ${req.body.nationality}
    PassportNumber: ${req.body.passportNumber}
    IssueDate: ${req.body.issueDate}
    ExpiryDate: ${req.body.expiryDate}
    Education: ${req.body.education}
    HomeAddress: ${req.body.homeAddress}
    VisitPurpose: ${req.body.visitPurpose}
    PartnerPhone: ${req.body.partnerPhone}
    CompanyCountry: ${req.body.companyCountry}
    `
    //FUCK:
    //MAIL:gyzylgul.mamedkuliyeva@tef-turkmenistan.com
    // mailto('gyzylgul.mamedkuliyeva@tef-turkmenistan.com', `Visa request no: ${visa_request.id}\n${message}`);
    return res.status(201).send(visa_request);
});

exports.uploadAvatar = catchAsync(async (req, res, next) => {
    if (!req.files || !req.files.images)
        return next(new AppError("Provide Image", 404));

    const visa = await VisaRequest.findByPk(req.params.id);
    if (!visa) return next(new AppError("Visa not found", 404));
    if (visa.photo) deleteFile(visa.photo);
    const photo = `./public/delegates/images/${uuid.v4()}.webp`;
    await sharp(req.files.images.data)
        .toFormat("webp")
        .webp()
        .toFile(photo);

    await visa.update({ photo });

    return res.status(201).json({ msg: "Success" });
});

exports.uploadPassports = catchAsync(async (req, res) => {
    const user = await VisaRequest.findByPk(req.params.id);
    if (!user) return new AppError("This user not found");
    var passports;
    if (req.files) {
        passports = Object.values(req.files);
        passports = saveFiles(passports, "delegates/passports/" + req.params.id, { image: false });
        // deleteFile("profile-passports/" + req.user._id + "/" + oldImage(user.image));
        passports = JSON.stringify(passports);
    }
    await user.update({ passports });
    return res.status(200).json({ msg: "OK" });
});