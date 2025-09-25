const catchAsync = require('../../../utils/catchAsync');
const AppError = require('../../../utils/appError');
const { ChatRoomMessage, ChatRoom, User } = require('../../../models');
const fs = require('fs');
const sharp = require('sharp');
const path = require('path');
const uuid = require('uuid');
const { deleteFile } = require('../../../utils/file');
exports.getAllMessages = catchAsync(async (req, res, next) => {
    const chatroom = await ChatRoom.findByPk(req.params.id);
    if (!chatroom) return next(new AppError("This entry not found", 404));
    // const msg = await ChatRoomMessage.create({chatRoomId: req.params.id, senderId: req.user.id, content: new Date().getUTCDate()});
    var where = {};
    where.chatRoomId = parseInt(req.params.id);
    const { count, rows } = await ChatRoomMessage.findAndCountAll({ where, include: [{ model: User, as: "sender", attributes: ['id', 'firstName', 'lastName', 'avatar'] }] });

    return res.status(200).json({ count, data: rows });
})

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
        if (realFilename.includes('.mp4')) mediaType = 'video/mp4';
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
        message['chatRoomId'] = parseInt(req.params.id);
        const msg = await ChatRoomMessage.create(message);
        return res.send(msg);
    } catch (error) {
        console.error('Error saving file:', error);
        return res.status(500).send('Error uploading file.');
    }
});

exports.removeMessage = catchAsync(async (req, res, next) => {
    const message = await ChatRoomMessage.findByPk(req.params.id);
    if (!message) return next(new AppError("This entry not found!", 404));
    if (message.senderId != req.user.id) return res.status(401).json({ msg: "This message does not belong to you" });
    if (message.mediaUrl) deleteFile(message.mediaUrl);
    await message.destroy();
    return res.status(200).json({ msg: "Deleted" });
})