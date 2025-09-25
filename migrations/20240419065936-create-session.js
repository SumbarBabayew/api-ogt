'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Sessions', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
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
      topicEn: { type: Sequelize.TEXT },
      topicRu: { type: Sequelize.TEXT },
      topicX: { type: Sequelize.TEXT },
      aboutEn: { type: Sequelize.TEXT },
      aboutRu: { type: Sequelize.TEXT },
      aboutX: { type: Sequelize.TEXT },
      time: { type: Sequelize.STRING },
      orderNumber: { type: Sequelize.INTEGER },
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
    await queryInterface.dropTable('Sessions');
  }
};