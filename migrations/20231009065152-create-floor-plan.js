'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('FloorPlans', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      imageEn: {
        type: Sequelize.STRING
      },
      imageRu: {
        type: Sequelize.STRING
      },
      imageX: {
        type: Sequelize.STRING
      },
      nationalCount: {
        type: Sequelize.INTEGER
      },
      internationalCount: {
        type: Sequelize.INTEGER
      },
      turkmenCount: {
        type: Sequelize.INTEGER
      },
      netCount: {
        type: Sequelize.INTEGER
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
    await queryInterface.dropTable('FloorPlans');
  }
};