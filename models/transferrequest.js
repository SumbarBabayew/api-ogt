'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class TransferRequest extends Model {
    static associate({TransferFeature, Event}) {
      this.belongsTo(TransferFeature, {
        foreignKey: "transferFeatureId",
        as: "transferFeature"
      });
      this.belongsTo(Event, {
        foreignKey: 'eventId',
        as: 'event'
      });
    }
  }
  TransferRequest.init({
    firstName: DataTypes.STRING,
    lastName: DataTypes.STRING,
    email: DataTypes.STRING,
    phone: DataTypes.STRING,
    company: DataTypes.STRING,
  }, {
    sequelize,
    modelName: 'TransferRequest',
  });
  return TransferRequest;
};