'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class DelegateRegister extends Model {
    static associate({Event}) {
      this.belongsTo(Event, {
        foreignKey: 'eventId',
        as: 'event'
      });
    }
  }
  DelegateRegister.init({
    firstName: DataTypes.STRING,
    lastName: DataTypes.STRING,
    position: DataTypes.STRING,
    email: DataTypes.STRING,
    phone: DataTypes.STRING,
    country: DataTypes.STRING,
    organisation: DataTypes.STRING,
    website: DataTypes.STRING,
    legalAddress: DataTypes.STRING,
    orgCountry: DataTypes.STRING,
    orgDescription: DataTypes.TEXT,
    participationType: DataTypes.STRING, //[IN-PERSON, ONLINE]
    participationFormat: DataTypes.STRING, //[DELEGATE, SPEAKER, PRESS, SPONSOR, DIPMISSION, ORGANISER]
  }, {
    sequelize,
    modelName: 'DelegateRegister',
  });
  return DelegateRegister;
};