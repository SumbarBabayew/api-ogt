'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('ChatRooms', {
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
      isPrivate: {
        type: Sequelize.BOOLEAN
      },
      memberCount: {
        type: Sequelize.INTEGER,
      },
      image: {
        type: Sequelize.STRING
      },
      blockTextEn: {
        type: Sequelize.STRING
      },
      blockTextRu: {
        type: Sequelize.STRING
      },
      orderNumber: {
        type: Sequelize.INTEGER
      },
      creatorId: {
        type: Sequelize.INTEGER,
        defaultValue: 0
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
    await queryInterface.dropTable('ChatRooms');
  }
};