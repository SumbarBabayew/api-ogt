'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Partner extends Model {
    static associate(models) {
    }
  }
  Partner.init({
    partnerTypeEn: DataTypes.STRING,
    partnerTypeRu: DataTypes.STRING,
    partnerTypeX: DataTypes.STRING,
    orderNumber: DataTypes.INTEGER,
    image: DataTypes.STRING,
    siteUrl: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Partner',
  });
  return Partner;
};
