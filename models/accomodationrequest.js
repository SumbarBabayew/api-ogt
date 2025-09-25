'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class AccomodationRequest extends Model {
    static associate({ Hotel, User, Event }) {
      this.belongsTo(Hotel, {
        foreignKey: "hotelId",
        as: "hotel"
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
  AccomodationRequest.init({
    firstName: DataTypes.STRING,
    lastName: DataTypes.STRING,
    phone: DataTypes.STRING,
    email: DataTypes.STRING,
    company: DataTypes.STRING,
    checkInDate: DataTypes.STRING,
    checkOutDate: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'AccomodationRequest',
  });
  return AccomodationRequest;
};