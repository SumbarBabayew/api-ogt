'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class EventHotels extends Model {
    static associate() {}
  }
  EventHotels.init({
    eventId: DataTypes.INTEGER,
    hotelId: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'EventHotels',
  });
  return EventHotels;
};