"use strict";
require('dotenv').config();
module.exports = {
  up: async (queryInterface, DataTypes) => {
    await queryInterface.bulkInsert(
      "TransferFeatures",
      [
        {
          nameEn: "1 hour - $50 (min 3 hours)",
          nameRu: "1 час - $50 (мин 3 часа)",
          nameX: "1 sag - 50$ (azyndan 3 sag)",
          orderNumber: 1,
          transferId: 1,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "8 hours - $300",
          nameRu: "8 часов - 300$",
          nameX: "8 sag - 300$",
          orderNumber: 2,
          transferId: 1,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "1 hour - $40 (min 3 hours)",
          nameRu: "1 час - $40 (мин 3 часа)",
          nameX: "1 sag - 40$ (azyndan 3 sag)",
          orderNumber: 3,
          transferId: 2,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "8 hours - $250",
          nameRu: "8 часов - 250$",
          nameX: "8 sag - 250$",
          orderNumber: 4,
          transferId: 2,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "1 hour - $200",
          nameRu: "1 час - $200",
          nameX: "1 sag - 200$",
          orderNumber: 5,
          transferId: 3,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "8 hours - $1000",
          nameRu: "8 часов - 1000$",
          nameX: "8 sag - 1000$",
          orderNumber: 6,
          transferId: 3,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "1 hour - $200",
          nameRu: "1 час - $200",
          nameX: "1 sag - 200$",
          orderNumber: 7,
          transferId: 4,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "8 hours - $1000",
          nameRu: "8 часов - 1000$",
          nameX: "8 sag - 1000$",
          orderNumber: 8,
          transferId: 4,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "1 hour - $50",
          nameRu: "1 час - $50",
          nameX: "1 sag - 50$",
          orderNumber: 9,
          transferId: 5,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "8 hours - $400",
          nameRu: "8 часов - 400$",
          nameX: "8 sag - 400$",
          orderNumber: 10,
          transferId: 5,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "1 hour - $50",
          nameRu: "1 час - $50",
          nameX: "1 sag - 50$",
          orderNumber: 11,
          transferId: 6,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "8 hours - $400",
          nameRu: "8 часов - 400$",
          nameX: "8 sag - 400$",
          orderNumber: 12,
          transferId: 6,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },

      ],
      {}
    );
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("TransferFeatures", null, {});
  },
};