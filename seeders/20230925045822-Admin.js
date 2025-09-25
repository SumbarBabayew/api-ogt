"use strict";
const bcrypt = require("bcryptjs");
require('dotenv').config();
module.exports = {
  up: async (queryInterface, DataTypes) => {
    await queryInterface.bulkInsert(
      "Admins",
      [
        {
          username: "admin",
          password: await bcrypt.hash("Turkmenenergyforumtm2024**", parseInt(process.env.BCRYPT_ROUND)),
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        }
      ],
      {}
    );
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("Admins", null, {});
  },
};