'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class HotelRoom extends Model {
    static associate({Hotel}) {
      this.belongsTo(Hotel, {
        foreignKey: 'hotelId',
        as: 'hotel'
      });
    }
  }
  HotelRoom.init({
    nameEn: DataTypes.STRING,
    nameRu: DataTypes.STRING,
    nameX: DataTypes.STRING,
    aboutEn: DataTypes.TEXT,
    aboutRu: DataTypes.TEXT,
    aboutX: DataTypes.TEXT,
    images: {
      type: DataTypes.TEXT,
      get: function () {
        try {
          if (
            this.getDataValue("images") === null ||
            this.getDataValue("images") === "null"
          )
            return [];
          return JSON.parse(this.getDataValue("images"));
        } catch (err) {
          return [];
        }
      },
      set: function (value) {
        value = value || [];
        this.setDataValue("images", JSON.stringify(value));
      },
    },
    price: DataTypes.REAL
  }, {
    sequelize,
    modelName: 'HotelRoom',
  });
  return HotelRoom;
};