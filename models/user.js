'use strict';
const {
  Model
} = require('sequelize');
const bcrypt = require('bcryptjs');
require('dotenv').config();
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate({ Message, ChatRoom, ChatRoomMessage, VisaRequest, FlightRequest, AccomodationRequest, ParticipantCompany }) {
      this.belongsTo(ParticipantCompany, {
        foreignKey: "participantCompanyId",
        as: "participantCompany"
      });
      this.belongsToMany(ChatRoom, {
        through: "UserChatRooms",
        foreignKey: "userId",
        as: "user_chatrooms"
      })
      this.hasMany(Message, {
        foreignKey: "senderId",
        as: "outgoing_messages"
      });
      this.hasMany(Message, {
        foreignKey: "receiverId",
        as: "incoming_messages"
      });
      this.hasMany(ChatRoomMessage, {
        foreignKey: "senderId",
        as: "chatroom_messages"
      });
      this.hasMany(VisaRequest, {
        foreignKey: "userId",
        as: "visa_requests"
      });
      this.hasMany(FlightRequest, {
        foreignKey: "userId",
        as: "flight_requests"
      });
      this.hasMany(AccomodationRequest, {
        foreignKey: "userId",
        as: "accomodation_requests"
      });
    }
  }
  User.init({
    firstName: DataTypes.STRING,
    lastName: DataTypes.STRING,
    position: DataTypes.STRING,
    avatar: DataTypes.STRING,
    fcmToken: DataTypes.STRING,
    email: DataTypes.STRING,
    phone: DataTypes.STRING,
    password: DataTypes.STRING,
    connectedWith: {
      type: DataTypes.INTEGER
    },
    isBlocked: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    orderNumber: {
      type: DataTypes.INTEGER
    },
    // Добавляем новые поля
    isSpeaker: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    speakerId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    }
  }, {
    sequelize,
    modelName: 'User',
  });

  User.beforeCreate(async (user, options) => {
    if (user.password) user.password = await bcrypt.hash(user.password, parseInt(process.env.BCRYPT_ROUND));
  });
  return User;
};