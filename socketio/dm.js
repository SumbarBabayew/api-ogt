const REDIS = require("../redis");
const { Message, User } = require('../models');
const jwt = require('jsonwebtoken');
const { createMessage } = require('./../controllers/v1/user/chat.controller');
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
const dm = async (socket, message) => {
  message.from = socket.user.id;
  const messageString = [message.to, socket.user.id, message.content, message.token].join(
    "."
  );
  const msgJSON = JSON.parse(message);
  jwtVerify(msgJSON.token, "kerim")
    .then(async (decoded) => {
      await REDIS.lpush(`chat:${message.to}`, messageString);
      await REDIS.lpush(`chat:${decoded.id}`, messageString);
      socket.to(msgJSON.to).emit("dm", message);
      console.log(msgJSON.mediaUrl);
      if (msgJSON.mediaUrl && msgJSON.mediaUrl.length > 10) return;

      // const msg = await Message.create({ senderId: decoded.id, receiverId: msgJSON.to, content: msgJSON.content });
      const msg = await createMessage(decoded.id, msgJSON.to, msgJSON.content);
      const user = await User.findOne({ where: { id: msgJSON.to } });
      const destinationUser = await User.findByPk(decoded.id);
      console.log('I am here');
      if (msg && user && user.fcmToken && user.connectedWith != msgJSON.from) {
      console.log('I am in if case');

        sendNotification(user.fcmToken, `${destinationUser.firstName} ${destinationUser.lastName}`, msgJSON.content);
      }
    })
    .catch(err => console.error(err));

};

module.exports = dm;