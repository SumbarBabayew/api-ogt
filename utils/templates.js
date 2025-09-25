const path = require('path');
const fs = require('fs');
const logoPath1 = path.join(__dirname, '..', 'views/images/image-1.jpeg');
const logoPath2 = path.join(__dirname, '..', 'views/images/image-2.png');
const logoPath3 = path.join(__dirname, '..', 'views/images/image-3.png');
const logoPath5 = path.join(__dirname, '..', 'views/images/image-5.jpeg');
const logoPath6 = path.join(__dirname, '..', 'views/images/image-6.png');
const logoPath7 = path.join(__dirname, '..', 'views/images/image-7.png');
const logoPath8 = path.join(__dirname, '..', 'views/images/image-8.jpeg');
const attachments = [{
    filename: 'image-1.jpeg',
    path: logoPath1,
    cid: 'unique@confirmation1.com',
    contentType: 'image/jpeg',
    contentDisposition: 'inline'
},
{
    filename: 'image-2.png',
    path: logoPath2,
    cid: 'unique@confirmation2.com',
    contentType: 'image/png',
    contentDisposition: 'inline'
},
{
    filename: 'image-3.png',
    path: logoPath3,
    cid: 'unique@confirmation3.com',
    contentType: 'image/png',
    contentDisposition: 'inline'
},
{
    filename: 'image-5.jpeg',
    path: logoPath5,
    cid: 'unique@confirmation5.com',
    contentType: 'image/jpeg',
    contentDisposition: 'inline'
},
{
    filename: 'image-6.png',
    path: logoPath6,
    cid: 'unique@confirmation6.com',
    contentType: 'image/png',
    contentDisposition: 'inline'
},
{
    filename: 'image-7.png',
    path: logoPath7,
    cid: 'unique@confirmation7.com',
    contentType: 'image/png',
    contentDisposition: 'inline'
},
{
    filename: 'image-8.jpeg',
    path: logoPath8,
    cid: 'unique@confirmation8.com',
    contentType: 'image/jpeg',
    contentDisposition: 'inline'
}];
exports.passwordTemplate = (firstName, lastName, password, destination) => {
    const templatePath = path.join(__dirname, '..', 'views/confirmation.html');

    let template = fs.readFileSync(templatePath, 'utf-8');
    template = template.replace("{{firstName}}", firstName);
    template = template.replace("{{lastName}}", lastName);
    template = template.replace("{{password}}", password);
    var mailOptions = {
        from: "noreply@tef-turkmenistan.com",
        to: destination,
        subject: `TEF App`,
        html: template,
        attachments: attachments
        // text: text
    };
    return mailOptions;
}

exports.registrationTemplate = (event, firstname, lastname, email, phone, position, country, organisation, website, legal_address, org_country, description, participation_type, participation_format, destination, subject) => {
    const templatePath = path.join(__dirname, '..', 'views/registration.html');

    let template = fs.readFileSync(templatePath, 'utf-8');
    template = template.replace("{{event}}", event);
    template = template.replace("{{firstname}}", firstname);
    template = template.replace("{{lastname}}", lastname);
    template = template.replace("{{email}}", email);
    template = template.replace("{{phone}}", phone);
    template = template.replace("{{position}}", position);
    template = template.replace("{{country}}", country);
    template = template.replace("{{organisation}}", organisation);
    template = template.replace("{{website}}", website);
    template = template.replace("{{legal_address}}", legal_address);
    template = template.replace("{{org_country}}", org_country);
    template = template.replace("{{description}}", description);
    template = template.replace("{{participation_type}}", participation_type);
    template = template.replace("{{participation_format}}", participation_format);
    var mailOptions = {
        from: "noreply@tef-turkmenistan.com",
        to: destination,
        subject: subject,
        html: template,
        attachments: attachments
        // text: text
    };
    return mailOptions;
}