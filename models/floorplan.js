'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class FloorPlan extends Model {
    static associate({Event}) {
      this.belongsTo(Event, {
        foreignKey: 'eventId',
        as: 'event'
      });
    }
  }
  FloorPlan.init({
    imageEn: DataTypes.STRING,
    imageRu: DataTypes.STRING,
    imageX: DataTypes.STRING,
    nationalCount: DataTypes.INTEGER,
    internationalCount: DataTypes.INTEGER,
    turkmenCount: DataTypes.INTEGER,
    netCount: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'FloorPlan',
  });
  return FloorPlan;
};