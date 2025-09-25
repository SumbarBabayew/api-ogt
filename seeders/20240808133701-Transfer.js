"use strict";
require('dotenv').config();
module.exports = {
  up: async (queryInterface, DataTypes) => {
    await queryInterface.bulkInsert(
      "Transfers",
      [
        {
          nameEn: "YUTONG bus for 50 people",
          nameRu: "Автобус YUTONG на 50 человек.",
          nameX: "50 adam üçin YUTONG awtobus",
          orderNumber: 1,
          image: "./public/transfers/2008ba6d-7331-4eda-964a-e7447c01e0f4.webp",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "TOYOTA HIACE micro-bus for 12 people",
          nameRu: "Микроавтобус TOYOTA HIACE на 12 человек",
          nameX: "12 adam üçin TOYOTA HIACE",
          orderNumber: 2,
          image: "./public/transfers/fa4e3aee-a0c6-4798-9054-da091605a86a.webp",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "TOYOTA LAND CRUISER 2022 with a driver",
          nameRu: "TOYOTA LAND CRUISER 2022 с водителем",
          nameX: "Sürüji bilen TOYOTA LAND CRUISER 2022",
          orderNumber: 3,
          image: "./public/transfers/6585227e-739d-4638-a63b-9a3ed3a0fa44.webp",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "MERCEDES C CLASS with a driver",
          nameRu: "MERCEDES C CLASS с водителем",
          nameX: "Sürüji bilen MERCEDES C CLASS",
          orderNumber: 4,
          image: "./public/transfers/ca434c33-badb-489a-82b0-5620e9849a1e.webp",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "TOYOTA CAMRY with a driver",
          nameRu: "TOYOTA CAMRY с водителем",
          nameX: "Sürüji bilen TOYOTA CAMRY",
          orderNumber: 5,
          image: "./public/transfers/60931317-7604-4043-8031-1c6cbc928c98.webp",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "HYUNDAI SONATA with a driver",
          nameRu: "HYUNDAI SONATA с водителем",
          nameX: "Sürüji bilen HYUNDAI SONATA",
          orderNumber: 6,
          image: "./public/transfers/f838408c-eeb8-42e7-97e5-dc1f62660ae5.webp",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
      ],
      {}
    );
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("Transfers", null, {});
  },
};