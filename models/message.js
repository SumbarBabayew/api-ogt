'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Message extends Model {
    static associate({ User }) {
      this.belongsTo(User, {
        foreignKey: "senderId",
        as: "sender"
      });
      this.belongsTo(User, {
        foreignKey: "receiverId",
        as: "receiver"
      });
    }
  }
  Message.init({
    content: DataTypes.TEXT,
    mediaUrl: DataTypes.STRING,
    mediaType: DataTypes.STRING,
    isRead: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    }
  }, {
    sequelize,
    modelName: 'Message',
  });
  return Message;
};