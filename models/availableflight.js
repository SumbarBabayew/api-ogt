'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class AvailableFlight extends Model {
    static associate({ FlightCountry, FlightRequest }) {
      this.belongsTo(FlightCountry, {
        foreignKey: "startId",
        as: "start"
      });
      this.belongsTo(FlightCountry, {
        foreignKey: "destinationId",
        as: "destination"
      });
      this.hasMany(FlightRequest, {
        foreignKey: "flightId",
        as: "requests"
      });
    }
  }
  AvailableFlight.init({
    departureTime: DataTypes.STRING,
    landingTime: DataTypes.STRING,
  }, {
    sequelize,
    modelName: 'AvailableFlight',
  });
  return AvailableFlight;
};