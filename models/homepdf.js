'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class HomePdf extends Model {
    static associate(models) {
    }
  }
  HomePdf.init({
    nameEn: DataTypes.STRING,
    nameRu: DataTypes.STRING,
    nameX: DataTypes.STRING,
    orderNumber: DataTypes.INTEGER,
    image: DataTypes.STRING,
    fileEnUrl: DataTypes.STRING,
    fileRuUrl: DataTypes.STRING,
    fileXUrl: DataTypes.STRING,
  }, {
    sequelize,
    modelName: 'HomePdf',
  });
  return HomePdf;
};