'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('Events', 'PDFlink', {
      type: Sequelize.STRING,
      allowNull: true,
    });

    await queryInterface.addColumn('Events', 'agendaIsReady', {
      type: Sequelize.BOOLEAN,
      defaultValue: true,
      allowNull: false
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('Events', 'PDFlink');
    await queryInterface.removeColumn('Events', 'agendaIsReady');
  }
};
