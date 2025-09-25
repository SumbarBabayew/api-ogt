'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('AboutConferences', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      titleEn: {
        type: Sequelize.TEXT
      },
      titleRu: {
        type: Sequelize.TEXT
      },
      titleX: {
        type: Sequelize.TEXT
      },
      
      bodyRu: {
        type: Sequelize.TEXT
      },
      bodyEn: {
        type: Sequelize.TEXT
      },
      bodyX: {
        type: Sequelize.TEXT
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
    await queryInterface.dropTable('AboutConferences');
  }
};