'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class WarningText extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  WarningText.init({
    textEn: DataTypes.STRING,
    textRu: DataTypes.STRING,
    textX: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'WarningText',
  });
  return WarningText;
};