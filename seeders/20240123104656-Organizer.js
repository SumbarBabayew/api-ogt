"use strict";
const bcrypt = require("bcryptjs");
require('dotenv').config();
module.exports = {
  up: async (queryInterface, DataTypes) => {
    await queryInterface.bulkInsert(
      "Organizers",
      [
        {
          siteUrl: "https://turkmennebit.gov.tm/",
          image: "./public/organizers/tmneft_180x134.png",
          organizerType: "ORGANIZER",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          siteUrl: "https://turkmengaz.gov.tm/en",
          image: "./public/organizers/tmgas_180x134.png",
          organizerType: "ORGANIZER",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          siteUrl: "https://tmgeology.gov.tm/",
          image: "./public/organizers/tmgeologiya_180x134.png",
          organizerType: "ORGANIZER",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          siteUrl: "https://www.gaffneycline.com/",
          image: "./public/organizers/gaffney_180x134.png",
          organizerType: "COORGANIZER",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
      ],
      {}
    );
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("Organizers", null, {});
  },
};