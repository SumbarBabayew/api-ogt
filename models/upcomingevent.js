'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class UpcomingEvent extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  UpcomingEvent.init({
    nameEn: DataTypes.STRING,
    nameRu: DataTypes.STRING,
    nameX: DataTypes.STRING,
    aboutEn: DataTypes.TEXT,
    aboutRu: DataTypes.TEXT,
    aboutX: DataTypes.TEXT,
    time: DataTypes.STRING,
    orderNumber: DataTypes.INTEGER,
    image: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'UpcomingEvent',
  });
  return UpcomingEvent;
};