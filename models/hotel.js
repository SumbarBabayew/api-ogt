'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Hotel extends Model {
    static associate({ AccomodationRequest, RoomFeature, HotelRoom, Event }) {
      this.belongsToMany(Event, {
        foreignKey: "hotelId",
        as: "hotel_events",
        through: "EventHotels"
      });
      this.hasMany(AccomodationRequest, {
        foreignKey: "hotelId",
        as: "requests"
      });
      this.hasMany(RoomFeature, {
        foreignKey: "hotelId",
        as: "features"
      });
      this.hasMany(HotelRoom, {
        foreignKey: 'hotelId',
        as: 'rooms'
      })
    }
  }
  Hotel.init({
    nameEn: DataTypes.STRING,
    nameRu: DataTypes.STRING,
    nameX: DataTypes.STRING,
    aboutEn: DataTypes.TEXT,
    aboutRu: DataTypes.TEXT,
    aboutX: DataTypes.TEXT,
    checkInTime: DataTypes.STRING,
    checkOutTime: DataTypes.STRING,
    image: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Hotel',
  });
  return Hotel;
};