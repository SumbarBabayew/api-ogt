'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class News extends Model {
    static associate(models) {
    }
  }
  News.init({
    image: DataTypes.STRING,
    preview: DataTypes.STRING,
    titleRu: DataTypes.TEXT,
    titleEn: DataTypes.TEXT,
    titleX: DataTypes.TEXT,
    bodyRu: DataTypes.TEXT,
    bodyEn: DataTypes.TEXT,
    bodyX: DataTypes.TEXT
  }, {
    sequelize,
    modelName: 'News',  
  });
  return News;
};