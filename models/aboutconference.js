'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class AboutConference extends Model {
    static associate({ Event }) {
      this.belongsTo(Event, {
        foreignKey: 'eventId',
        as: 'event'
      });
    }
  }
  AboutConference.init({
    titleEn: DataTypes.TEXT,
    titleRu: DataTypes.TEXT,
    titleX: DataTypes.TEXT,
    bodyEn: DataTypes.TEXT,
    bodyRu: DataTypes.TEXT,
    bodyX: DataTypes.TEXT,
  }, {
    sequelize,
    modelName: 'AboutConference',
  });
  return AboutConference;
};