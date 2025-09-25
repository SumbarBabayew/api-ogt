"use strict";
module.exports = {
  up: async (queryInterface, DataTypes) => {
    await queryInterface.bulkInsert(
      "Onboardings",
      [
        {
          title: "Reliable",
          subtitle: "Powering Progress - Reliable Energy\n for Every Moment.",
          image: "./public/onboardings/1.webp",
          orderNumber: 1,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          title: "Sustainable",
          subtitle: "Powering Tomorrow, Sustainably Today!",
          image: "./public/onboardings/2.webp",
          orderNumber: 2,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          title: "Clean Energy",
          subtitle: "Empower Tomorrow - Embrace\n Clean Energy Today!",
          image: "./public/onboardings/3.webp",
          orderNumber: 3,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
      ],
      {}
    );
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("Onboardings", null, {});
  },
};