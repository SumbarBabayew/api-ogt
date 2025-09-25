'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Transfer extends Model {
    static associate({TransferFeature}) {
      this.hasMany(TransferFeature, {
        foreignKey: 'transferId',
        as: 'features'
      });
    }
  }
  Transfer.init({
    nameEn: DataTypes.STRING,
    nameRu: DataTypes.STRING,
    nameX: DataTypes.STRING,
    orderNumber: DataTypes.INTEGER,
    image: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Transfer',
  });
  return Transfer;
};