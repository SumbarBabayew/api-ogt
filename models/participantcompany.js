'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ParticipantCompany extends Model {
    static associate({ ParticipantCategory, User }) {
      this.belongsToMany(ParticipantCategory, {
        foreignKey: "participantCompanyId",
        as: "company_categories",
        through: "ParticipantCompanyCategories"
      });
      this.hasMany(User, {
        foreignKey: "participantCompanyId",
        as: "users"
      });
    }
  }
  ParticipantCompany.init({
    nameEn: DataTypes.STRING,
    nameRu: DataTypes.STRING,
    nameX: DataTypes.STRING,
    infoEn: DataTypes.TEXT,
    infoRu: DataTypes.TEXT,
    infoX: DataTypes.TEXT,
    siteUrl: DataTypes.STRING,
    image: DataTypes.STRING,
    customId: DataTypes.INTEGER,
    orderNumber: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'ParticipantCompany',
  });
  return ParticipantCompany;
};