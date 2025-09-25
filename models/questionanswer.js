'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class QuestionAnswer extends Model {
    static associate({ Event }) {
      this.belongsTo(Event, {
        foreignKey: "eventId",
        as: "event"
      })
    }
  }
  QuestionAnswer.init({
    questionEn: DataTypes.TEXT,
    questionRu: DataTypes.TEXT,
    questionX: DataTypes.TEXT,
    answerEn: DataTypes.TEXT,
    answerRu: DataTypes.TEXT,
    answerX: DataTypes.TEXT,
    orderNumber: DataTypes.INTEGER,
    eventId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    }
  }, {
    sequelize,
    modelName: 'QuestionAnswer',
  });
  return QuestionAnswer;
};