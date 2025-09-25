'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class RoomFeature extends Model {
    static associate({Hotel}) {
      this.belongsTo(Hotel, {
        foreignKey: 'hotelId',
        as: 'hotel'
      })
    }
  }
  RoomFeature.init({
    icon: DataTypes.STRING,
    nameEn: DataTypes.STRING,
    nameRu: DataTypes.STRING,
    nameX: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'RoomFeature',
  });
  return RoomFeature;
};