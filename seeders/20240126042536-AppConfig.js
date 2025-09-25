"use strict";
const bcrypt = require("bcryptjs");
require('dotenv').config();
module.exports = {
  up: async (queryInterface, DataTypes) => {
    await queryInterface.bulkInsert(
      "AppConfigs",
      [
        {
          logo: "./public/errors/ogt_logo.png",
          floorPlanEnabled: false,
          color: "0067B8",
          registerEnabled: true,
          visaEnabled: true,
          accomodationEnabled: true,
          flightEnabled: true,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        }
      ],
      {}
    );
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("AppConfigs", null, {});
  },
};
