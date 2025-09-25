'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Gallery extends Model {
    static associate({Event}) {
      this.belongsTo(Event, {
        foreignKey: "eventId",
        as: "event"
      })
    }
  }
  Gallery.init({
    title: DataTypes.STRING,
    cover: DataTypes.STRING,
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
    orderNumber: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Gallery',
  });
  return Gallery;
};