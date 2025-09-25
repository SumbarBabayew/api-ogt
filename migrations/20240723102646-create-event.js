'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Events', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      name: {
        type: Sequelize.STRING
      },
      nameEn: {
        type: Sequelize.STRING
      },
      nameRu: {
        type: Sequelize.STRING
      },
      nameX: {
        type: Sequelize.STRING
      },
      subtitle: {
        type: Sequelize.STRING
      },
      fbTopic: {
        type: Sequelize.STRING
      },
      date: {
        type: Sequelize.STRING
      },
      logo: {
        type: Sequelize.STRING
      },
      color: {
        type: Sequelize.STRING
      },
      banner: {
        type: Sequelize.STRING,
      },
      floorPlanEnabled: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      exhibitorsEnabled: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      registerEnabled: { type: Sequelize.BOOLEAN, defaultValue: true },
      visaEnabled: { type: Sequelize.BOOLEAN, defaultValue: true },
      accomodationEnabled: { type: Sequelize.BOOLEAN, defaultValue: true },
      flightEnabled: { type: Sequelize.BOOLEAN, defaultValue: true },
      culturalEnabled: { type: Sequelize.BOOLEAN, defaultValue: true },
      transferenabled: {
        type: Sequelize.BOOLEAN,
        defaultValue: true
      },
      participantsEnabled: {
        type: Sequelize.BOOLEAN,
        defaultValue: true
      },
      pptPortalLink: {
        type: Sequelize.STRING
      },
      orderNumber: {
        type: Sequelize.INTEGER
      },
      isVisible: {
        type: Sequelize.BOOLEAN,
        defaultValue: true
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Events');
  }
};