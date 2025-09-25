'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Speakers', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      nameRu: {
        type: Sequelize.STRING
      },
      nameEn: {
        type: Sequelize.STRING
      },
      descriptionRu: {
        type: Sequelize.TEXT
      },
      descriptionEn: {
        type: Sequelize.TEXT
      },
      positionRu: {
        type: Sequelize.TEXT
      },
      positionEn: {
        type: Sequelize.TEXT
      },
      orderNumber: {
        type: Sequelize.INTEGER
      },
      image: {
        type: Sequelize.STRING
      },
      orgLogo: {
        type: Sequelize.STRING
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
    await queryInterface.dropTable('Speakers');
  }
};