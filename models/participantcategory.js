'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ParticipantCategory extends Model {
    static associate({ ParticipantCompany, Event }) {
      // this.belongsTo(Event, {
      //   foreignKey: "participantCategoryId",
      //   as: "participantCategory"
      // });
      this.belongsToMany(ParticipantCompany, {
        foreignKey: "participantCategoryId",
        as: "category_companies",
        through: "ParticipantCompanyCategories"
      })
    }
  }
  ParticipantCategory.init({
    nameEn: DataTypes.STRING,
    nameRu: DataTypes.STRING,
    nameX: DataTypes.STRING,
    orderNumber: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'ParticipantCategory',
  });
  return ParticipantCategory;
};