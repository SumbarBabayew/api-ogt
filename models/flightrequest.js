'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class FlightRequest extends Model {
    static associate({ AvailableFlight, User, Event }) {
      this.belongsTo(AvailableFlight, {
        foreignKey: "flightId",
        as: "flight"
      });
      this.belongsTo(User, {
        foreignKey: "userId",
        as: "user"
      });
      this.belongsTo(Event, {
        foreignKey: 'eventId',
        as: 'event'
      });
    }
  }
  FlightRequest.init({
    firstName: DataTypes.STRING,
    lastName: DataTypes.STRING,
    birthDate: DataTypes.STRING,
    nationality: DataTypes.STRING,
    passportNumber: DataTypes.STRING,
    passportExpiryDate: DataTypes.STRING,
    gender: DataTypes.STRING,
    isRound: DataTypes.STRING,
    email: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'FlightRequest',
  });
  return FlightRequest;
};