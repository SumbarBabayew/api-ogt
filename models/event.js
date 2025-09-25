'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Event extends Model {
    static associate({ Gallery, Agenda, AboutConference, FloorPlan, Notification, QuestionAnswer, ParticipantCategory, Hotel,
      DelegateRegister, VisaRequest, FlightRequest, AccomodationRequest, TransferRequest, CulturalProgramRequest
    }) {
      this.belongsToMany(Hotel, {
        foreignKey: "eventId",
        as: "event_hotels",
        through: "EventHotels"
      });
      this.hasMany(ParticipantCategory, {
        foreignKey: "eventId",
        as: "participant_categories"
      });
      this.hasMany(Agenda, {
        foreignKey: 'eventId',
        as: 'agendas'
      });
      this.hasMany(Gallery, {
        foreignKey: "eventId",
        as: "galleries"
      });
      this.hasOne(AboutConference, {
        foreignKey: 'eventId',
        as: 'aboutConference'
      });
      this.hasOne(FloorPlan, {
        foreignKey: 'eventId',
        as: 'floorPlan'
      });
      this.hasMany(Notification, {
        foreignKey: "eventId",
        as: "notifications"
      });
      this.hasMany(QuestionAnswer, {
        foreignKey: "eventId",
        as: "question_answers"
      });
      this.hasMany(DelegateRegister, {
        foreignKey: "eventId",
        as: "registered_delegates"
      });
      this.hasMany(VisaRequest, {
        foreignKey: "eventId",
        as: "visa_requests"
      });
      this.hasMany(FlightRequest, {
        foreignKey: "eventId",
        as: "flight_requests"
      });
      this.hasMany(AccomodationRequest, {
        foreignKey: "eventId",
        as: "accommodation_requests"
      });
      this.hasMany(TransferRequest, {
        foreignKey: "eventId",
        as: "transfer_requests"
      });
      this.hasMany(CulturalProgramRequest, {
        foreignKey: "eventId",
        as: "cultural_program_requests"
      });
    }
  }
  Event.init({
    name: DataTypes.STRING,
    nameEn: DataTypes.STRING,
    nameRu: DataTypes.STRING,
    nameX: DataTypes.STRING,
    subtitle: DataTypes.STRING,
    fbTopic: DataTypes.STRING,
    date: DataTypes.STRING,
    logo: DataTypes.STRING,
    color: DataTypes.STRING,
    banner: DataTypes.STRING,
    PDFlink: DataTypes.STRING,
    enableZoomLive: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      field: 'enableZoomLive'   // 👈 имя в БД то же самое
    },
    zoomUrl: {
      type: DataTypes.STRING,
      allowNull: true
    },
    floorPlanEnabled: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    exhibitorsEnabled: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    registerEnabled: { type: DataTypes.BOOLEAN, defaultValue: true },
    visaEnabled: { type: DataTypes.BOOLEAN, defaultValue: true },
    accomodationEnabled: { type: DataTypes.BOOLEAN, defaultValue: true },
    flightEnabled: { type: DataTypes.BOOLEAN, defaultValue: true },
    culturalEnabled: { type: DataTypes.BOOLEAN, defaultValue: true },
    pptPortalLink: DataTypes.STRING,
    transferenabled: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    participantsEnabled: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    orderNumber: {
      type: DataTypes.INTEGER
    },
    isVisible: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    agendaIsReady: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  }, {
    sequelize,
    modelName: 'Event',
  });
  return Event;
};