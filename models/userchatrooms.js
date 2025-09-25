'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class UserChatRooms extends Model {
    static associate() {
    }
  }
  UserChatRooms.init({
    userId: DataTypes.INTEGER,
    chatRoomId: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'UserChatRooms',
  });
  return UserChatRooms;
};