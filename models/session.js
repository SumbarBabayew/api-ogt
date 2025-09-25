'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Session extends Model {
    static associate({Speaker, Agenda}) {
      this.belongsToMany(Speaker, {
        through: "SpeakerSessions",
        foreignKey: "sessionId",
        as: "session_speakers"
      });
      // this.hasOne(Agenda, {
      //   foreignKey: "sessionId",
      //   as: "session"
      // })
      // this.belongsTo(Agenda, {
      //   foreignKey: "sessionId",
      //   as: "session"
      // })
    }
  }
  Session.init({
    nameEn: DataTypes.STRING,
    nameRu: DataTypes.STRING,
    nameX: DataTypes.STRING,
    topicEn: DataTypes.TEXT,
    topicRu: DataTypes.TEXT,
    topicX: DataTypes.TEXT,
    aboutEn: DataTypes.TEXT,
    aboutRu: DataTypes.TEXT,
    aboutX: DataTypes.TEXT,
    time: DataTypes.STRING,
    orderNumber: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Session',
  });
  return Session;
};