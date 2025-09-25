"use strict";
require('dotenv').config();
module.exports = {
  up: async (queryInterface, DataTypes) => {
    await queryInterface.bulkInsert(
      "Events",
      [
        {
          name: "OGT-2024",
          subtitle: "The 29th “Oil & Gas of Turkmenistan-2024” International Conference & EXPO",
          fbTopic: "ogt2024",
          date: "24.10-2024-27.10.2024",
          logo: "./public/events/8151bb26-b4a0-4129-a7da-2b1195d7243f_logo.webp",
          color: "0057B8",
          banner: "./public/events/3ebcedd2-973a-49e2-a91d-2ec3d3abd9b1_banner.webp",
          culturalEnabled: false,
          exhibitorsEnabled: false,
          floorPlanEnabled: true,
          registerEnabled: true,
          visaEnabled: true,
          accomodationEnabled: true,
          flightEnabled: true,
          orderNumber: 1,
          isVisible: true,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          name: "ITTC-2024",
          subtitle: "“International Transport and Transit Corridors: Interconnection and Development” International Conference & Expo",
          fbTopic: "ittc2024",
          date: "24.11-2024-27.11.2024",
          logo: "./public/events/9bca8958-1cab-4361-86e0-63919a079c43_logo.webp",
          color: "005B78",
          banner: "./public/events/4a67f9d4-2e32-4cb2-a86e-bb3ab99e6446_banner.webp",
          culturalEnabled: false,
          exhibitorsEnabled: false,
          floorPlanEnabled: true,
          registerEnabled: true,
          visaEnabled: true,
          accomodationEnabled: true,
          flightEnabled: true,
          orderNumber: 2,
          isVisible: true,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
      ],
      {}
    );
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("Events", null, {});
  },
};
