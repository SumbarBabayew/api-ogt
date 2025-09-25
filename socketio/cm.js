const REDIS = require("../redis");
const { ChatRoomMessage, User } = require('../models');
const jwt = require('jsonwebtoken');
const {
    sendNotification
} = require('../utils/sendNotification')
const jwtVerify = (token, secret) =>
    new Promise((resolve, reject) => {
        jwt.verify(token, secret, (err, decoded) => {
            if (err) reject(err);
            resolve(decoded);
        });
    });
const cm = async (socket, message) => {
    const messageString = [message.chatRoomId, socket.user.id, message.content].join(
        "."
    );
    message.from = socket.user.id;

    const msgJSON = JSON.parse(message);
    console.log(msgJSON);
    jwtVerify(msgJSON.token, "kerim").then(async (decoded) => {
        // to.from.content
        await REDIS.lpush(`chat:${message.to}`, messageString);
        await REDIS.lpush(`chat:${socket.user.id}`, messageString);
        console.log('Emiting', msgJSON.chatRoomId, message);
        socket.to(msgJSON.chatRoomId).emit("cm", message);
        if (msgJSON.mediaUrl && msgJSON.mediaUrl.length > 10) {
            console.log('Media url detected returning');
            return;
        }
        const msg = await ChatRoomMessage.create({ senderId: decoded.id, chatRoomId: msgJSON.chatRoomId, content: msgJSON.content });
        console.log(msg);
        //   const user = await User.findOne({where: {id: JSON.parse(message).to}});
        //   if(msg && user && user.fcmToken && user.connectedWith != JSON.parse(message).from){
        //     sendNotification(user.fcmToken, `${user.firstName} ${user.firstName}`, JSON.parse(message).content);
        //   }
    })
};

module.exports = cm;