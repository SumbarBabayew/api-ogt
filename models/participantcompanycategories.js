'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ParticipantCompanyCategories extends Model {
    static associate() {}
  }
  ParticipantCompanyCategories.init({
    participantCategoryId: DataTypes.INTEGER,
    participantCompanyId: DataTypes.INTEGER,
    isExhibitor: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
  }, {
    sequelize,
    modelName: 'ParticipantCompanyCategories',
  });
  return ParticipantCompanyCategories;
};