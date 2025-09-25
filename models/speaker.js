'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Speaker extends Model {
    static associate({ Session}) {
      this.belongsToMany(Session, {
        through: "SpeakerSessions",
        foreignKey: "speakerId",
        as: "speaker_sessions"
      });
    }
  }
  Speaker.init({
    nameRu: DataTypes.STRING,
    nameEn: DataTypes.STRING,
    nameX: DataTypes.STRING,
    descriptionRu: DataTypes.TEXT,
    descriptionEn: DataTypes.TEXT,
    descriptionX: DataTypes.TEXT,
    positionRu: DataTypes.TEXT,
    positionEn: DataTypes.TEXT,
    positionX: DataTypes.TEXT,
    orderNumber: DataTypes.INTEGER,
    image: DataTypes.STRING,
    orgLogo: DataTypes.STRING,
  }, {
    sequelize,
    modelName: 'Speaker',
  });
  return Speaker;
};