'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class AppConfig extends Model {
    static associate(models) {

    }
  }
  AppConfig.init({
    conferenceName: { type: DataTypes.STRING, defaultValue: "OGT-2024" },
    logo: DataTypes.STRING,
    banner: DataTypes.STRING,
    color: {
      type: DataTypes.STRING,
      defaultValue: "0057B8"
    },
    floorPlanEnabled: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    registerEnabled: { type: DataTypes.BOOLEAN, defaultValue: true },
    visaEnabled: { type: DataTypes.BOOLEAN, defaultValue: true },
    accomodationEnabled: { type: DataTypes.BOOLEAN, defaultValue: true },
    flightEnabled: { type: DataTypes.BOOLEAN, defaultValue: true },
  }, {
    sequelize,
    modelName: 'AppConfig',
  });
  return AppConfig;
};