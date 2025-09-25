const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { Message, User, sequelize } = require('../../../models');
const { Op } = require('sequelize');
const { search_body } = require('../../../utils/search_body');
const fs = require('fs');
const sharp = require('sharp');
const path = require('path');
const uuid = require('uuid');
const { deleteFile } = require('../../../utils/file');
exports.getAllUsers = catchAsync(async (req, res, next) => {
    const { limit, offset, keyword } = req.query;
    const attributes = { exclude: ['createdAt', 'updatedAt', 'password', 'fcmToken'] };
    var where = {};
    if (keyword) where = search_body(['firstName', 'lastName', 'position'], keyword);
    const order = [['orderNumber', 'ASC']];
    where = { ...where, ...{ id: { [Op.ne]: req.user.id } } };
    const { count, rows } = await User.findAndCountAll({
        where,
        limit,
        offset,
        attributes,
        order,
        include: [{
            model: Message,
            as: 'incoming_messages',
            where: {
                [Op.or]: {
                    senderId: req.user.id,
                    receiverId: req.user.id
                },
                // senderId: {
                //     [Op.ne]: req.user.id
                // },
            },
            limit: 1,
            order: [['createdAt', 'DESC']],
        },
        {
            model: Message,
            as: 'outgoing_messages',
            where: {
                [Op.or]: {
                    senderId: req.user.id,
                    receiverId: req.user.id
                },
                // receiverId: {
                //     [Op.ne]: req.user.id
                // }
            },
            limit: 1,
            order: [['createdAt', 'DESC']]
        },
        ],
        order: [[sequelize.literal('(SELECT MAX("createdAt") FROM "Messages" WHERE ("senderId" = :userId OR "receiverId" = :userId))'), 'DESC'], ['orderNumber', 'ASC']],
        replacements: { userId: req.user.id }
    });
    // const { count, rows } = await User.findAndCountAll({ where, limit, offset, attributes, order });
    return res.status(200).json({ count, data: rows });
});

exports.getRoomMessages = catchAsync(async (req, res, next) => {
    const order = [['createdAt', 'ASC']];
    const { count, rows } = await Message.findAndCountAll({
        where: {
            senderId: { [Op.or]: [req.user.id, req.params.id] },
            receiverId: { [Op.or]: [req.user.id, req.params.id] }
        },
        order,
        include: [{ model: User, as: "sender", attributes: ['id', 'firstName', 'lastName', 'avatar'] }]
    });
    await Message.update({ isRead: true }, { where: { receiverId: req.user.id } });
    return res.status(200).json({ count, data: rows });
});

exports.createMessage = async (senderId, receiverId, content) => {
    console.log('Message is creating');
    try {
        const message = await Message.create({ senderId, receiverId, content });
        return message;
    } catch (error) {
        return undefined;
    }
};

exports.uploadMedia = catchAsync(async (req, res, next) => {
    if (!req.files || !req.files.images) {
        console.log('No file uploaded.');
        return res.status(400).send('No file uploaded.');
    }

    const file = req.files.file || req.files.images;
    console.log(file);
    var mediaType = file.mimetype;
    if (!mediaType.startsWith('application/octet-stream') && !mediaType.startsWith('image/') && !mediaType.startsWith('video/') && !mediaType.startsWith('application/pdf') && !mediaType.startsWith('application/msword') && !mediaType.startsWith('application/vnd.ms-powerpoint')) {
        console.log('Invalid file type. Only images, videos, documents allowed.');
        return res.status(400).send('Invalid file type. Only images, videos, documents allowed.');
    }
    const realFilename = file.name;
    const newFilename = `${uuid.v4()}${path.extname(file.name)}`; // Generate new filename with extension
    const mediaUrl = path.join(__dirname, '../../../public/message-media', newFilename); // Construct the absolute path
    var message = {};
    try {
        await fs.writeFile(mediaUrl, file.data, () => { });
        if(realFilename.includes('.mp4')) mediaType = 'video/mp4';
        if (mediaType.startsWith('image/') || (file.name.includes('jpg') || file.name.includes('png') || file.name.includes('jpeg'))) {
            console.log('Converting to webp');
            mediaType = `${path.extname(file.name) == 'mp4' ? 'video' : 'image'}/${path.extname(file.name).substring(1)}`;
            const newName = uuid.v4();
            try {
                // Resize the image (adjust dimensions as needed)
                await sharp(mediaUrl)
                    .toFormat("webp")
                    .webp({ quality: 60 })
                    .toFile(`./public/message-media/${newName}.webp`);
            } catch (error) {
                console.error('Error resizing image:', error);
            }
        }
        message['content'] = realFilename;
        message['mediaType'] = mediaType;
        message['mediaUrl'] = `.${mediaUrl.split('api-ogt')[1]}`;
        message['senderId'] = req.user.id;
        message['receiverId'] = parseInt(req.params.id);
        const msg = await Message.create(message);
        return res.send(msg);
    } catch (error) {
        console.error('Error saving file:', error);
        return res.status(500).send('Error uploading file.');
    }
});

exports.removeMessage = catchAsync(async (req, res, next) => {
    const message = await Message.findByPk(req.params.id);
    if (!message) return next(new AppError("This entry not found!", 404));
    if (message.senderId != req.user.id) return res.status(401).json({ msg: "This message does not belong to you" });
    if(message.mediaUrl) deleteFile(message.mediaUrl);
    await message.destroy();
    return res.status(200).json({ msg: "Deleted" });
})