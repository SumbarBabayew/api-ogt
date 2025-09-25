'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('AppConfigs', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      logo: {
        type: Sequelize.STRING
      },
      color: {
        type: Sequelize.STRING
      },
      floorPlanEnabled: {
        type: Sequelize.BOOLEAN
      },
      registerEnabled: {
        type: Sequelize.BOOLEAN
      },
      visaEnabled: {
        type: Sequelize.BOOLEAN
      },
      accomodationEnabled: {
        type: Sequelize.BOOLEAN
      },
      flightEnabled: {
        type: Sequelize.BOOLEAN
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
    await queryInterface.dropTable('AppConfigs');
  }
};