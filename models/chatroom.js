'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ChatRoom extends Model {
    static associate({ User }) {
      this.belongsToMany(User, {
        through: "UserChatRooms",
        foreignKey: "chatRoomId",
        as: "chatroom_users"
      });
    }
  }
  ChatRoom.init({
    nameRu: DataTypes.STRING,
    nameEn: DataTypes.STRING,
    nameX: DataTypes.STRING,
    isPrivate: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    memberCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    image: DataTypes.STRING,
    blockTextEn: DataTypes.STRING,
    blockTextRu: DataTypes.STRING,
    blockTextX: DataTypes.STRING,
    creatorId: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    orderNumber: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'ChatRoom',
  });
  return ChatRoom;
};