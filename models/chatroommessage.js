'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ChatRoomMessage extends Model {
    static associate({User, ChatRoom}) {
      this.belongsTo(User, {
        foreignKey: "senderId",
        as: "sender"
      });
      this.belongsTo(ChatRoom, {
        foreignKey: "chatRoomId",
        as: "chatroom"
      });
    }
  }
  ChatRoomMessage.init({
    content: DataTypes.TEXT,
    mediaUrl: DataTypes.STRING,
    mediaType: DataTypes.STRING,
  }, {
    sequelize,
    modelName: 'ChatRoomMessage',
  });
  return ChatRoomMessage;
};