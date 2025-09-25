'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class TransferFeature extends Model {
    static associate({Transfer, TransferRequest}) {
      this.belongsTo(Transfer, {
        foreignKey: 'transferId',
        as: 'transfer'
      });
    }
  }
  TransferFeature.init({
    nameEn: DataTypes.STRING,
    nameRu: DataTypes.STRING,
    nameX: DataTypes.STRING,
    orderNumber: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'TransferFeature',
  });
  return TransferFeature;
};