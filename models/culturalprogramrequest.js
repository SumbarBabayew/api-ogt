'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class CulturalProgramRequest extends Model {
    static associate({Event}) {
      this.belongsTo(Event, {
        foreignKey: 'eventId',
        as: 'event'
      });
    }
  }
  CulturalProgramRequest.init({
    firstName: DataTypes.STRING,
    lastName: DataTypes.STRING,
    email: DataTypes.STRING,
    phone: DataTypes.STRING,
    company: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'CulturalProgramRequest',
  });
  return CulturalProgramRequest;
};