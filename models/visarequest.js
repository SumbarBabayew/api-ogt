'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class VisaRequest extends Model {
    static associate({ User, Event }) {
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
  VisaRequest.init({
    firstName: DataTypes.STRING,
    lastName: DataTypes.STRING,
    position: DataTypes.STRING,
    email: DataTypes.STRING,
    phone: DataTypes.STRING,
    gender: DataTypes.STRING,
    birthDate: DataTypes.STRING,
    birthPlace: DataTypes.STRING,
    nationality: DataTypes.STRING,
    passportNumber: DataTypes.STRING,
    issueDate: DataTypes.STRING,
    expiryDate: DataTypes.STRING,
    education: DataTypes.STRING,
    homeAddress: DataTypes.STRING,
    visitPurpose: DataTypes.STRING,
    partnerPhone: DataTypes.STRING,
    companyCountry: DataTypes.STRING,
    photo: DataTypes.STRING,
    passports: {
      type: DataTypes.TEXT,

      get: function () {
        try {
          if (
            this.getDataValue("passports") === null ||
            this.getDataValue("passports") === "null"
          )
            return [];
          return JSON.parse(JSON.parse(this.getDataValue("passports")));
        } catch (error) {
          return [];
        }
      },

      set: function (value) {
        value = value || [];
        this.setDataValue("passports", JSON.stringify(value));
      },
    },
  }, {
    sequelize,
    modelName: 'VisaRequest',
  });
  return VisaRequest;
};