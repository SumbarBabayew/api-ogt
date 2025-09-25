'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Notification extends Model {
    static associate({Event}) {
      this.belongsTo(Event, {
        foreignKey: 'eventId',
        as: 'event'
      })
    }
  }
  Notification.init({
    titleRu: DataTypes.STRING,
    titleEn: DataTypes.STRING,
    titleX: DataTypes.STRING,
    bodyRu: DataTypes.TEXT,
    bodyEn: DataTypes.TEXT,
    bodyX: DataTypes.TEXT,
    image: DataTypes.STRING,
    preview: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Notification',
  });
  return Notification;
};