'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Agenda extends Model {
    static associate({ Session, Event }) {
      this.belongsTo(Event, {
        foreignKey: 'eventId',
        as: 'event'
      });
      this.hasOne(Session, {
        foreignKey: "agendaId",
        as: "session"
      });
    }
  }
  Agenda.init({
    time: DataTypes.STRING,
    isBreak: DataTypes.BOOLEAN,
    breakEn: DataTypes.STRING,
    breakRu: DataTypes.STRING,
    breakX: DataTypes.STRING,
    orderNumber: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Agenda',
  });
  return Agenda;
};