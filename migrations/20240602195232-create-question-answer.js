'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('QuestionAnswers', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      questionEn: {
        type: Sequelize.TEXT
      },
      questionRu: {
        type: Sequelize.TEXT
      },
      questionX: {
        type: Sequelize.TEXT
      },
      answerEn: {
        type: Sequelize.TEXT
      },
      answerRu: {
        type: Sequelize.TEXT
      },
      answerX: {
        type: Sequelize.TEXT
      },
      orderNumber: {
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
    await queryInterface.dropTable('QuestionAnswers');
  }
};