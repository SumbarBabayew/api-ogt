'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class SpeakerSessions extends Model {
    static associate() {
    }
  }
  SpeakerSessions.init({
    speakerId: DataTypes.INTEGER,
    sessionId: DataTypes.INTEGER,
    isKeynote: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    isModerator: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
  }, {
    sequelize,
    modelName: 'SpeakerSessions',
  });
  return SpeakerSessions;
};