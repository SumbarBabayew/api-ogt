'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Feedback extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Feedback.init({
    fullnameEn: DataTypes.STRING,
    fullnameRu: DataTypes.STRING,
    fullnameX: DataTypes.STRING,
    companyEn: DataTypes.STRING,
    companyRu: DataTypes.STRING,
    companyX: DataTypes.STRING,
    feedbackEn: DataTypes.TEXT,
    feedbackRu: DataTypes.TEXT,
    feedbackX: DataTypes.TEXT,
    email: DataTypes.STRING,
    image: DataTypes.STRING,
    stars: DataTypes.INTEGER,
    isVisible: DataTypes.BOOLEAN
  }, {
    sequelize,
    modelName: 'Feedback',
  });
  return Feedback;
};