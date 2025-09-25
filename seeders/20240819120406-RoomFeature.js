"use strict";
const bcrypt = require("bcryptjs");
require('dotenv').config();
module.exports = {
  up: async (queryInterface, DataTypes) => {
    await queryInterface.bulkInsert(
      "RoomFeatures",
      [
        {
          icon: null,
          nameEn: "Breakfast",
          nameRu: "Завтрак",
          nameX: "Ertirlik",
          hotelId: 1,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          icon: null,
          nameEn: "Free Wi-Fi",
          nameRu: "Бесплатный Wi-Fi",
          nameX: "Mugt Wi-Fi",
          hotelId: 1,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          icon: null,
          nameEn: "SPA, indoor and outdoor swimming pools, gym",
          nameRu: "СПА центр, бассейны летнего и зимнего типа, спорт зал",
          nameX: "SPA, içki we daşky howuzlar, sport zaly",
          hotelId: 1,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          icon: null,
          nameEn: "Breakfast",
          nameRu: "Завтрак",
          nameX: "Ertirlik",
          hotelId: 2,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          icon: null,
          nameEn: "Free Wi-Fi",
          nameRu: "Бесплатный Wi-Fi",
          nameX: "Mugt Wi-Fi",
          hotelId: 2,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          icon: null,
          nameEn: "SPA, indoor and outdoor swimming pools, gym",
          nameRu: "СПА центр, бассейны летнего и зимнего типа, спорт зал",
          nameX: "SPA, içki we daşky howuzlar, sport zaly",
          hotelId: 2,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          icon: null,
          nameEn: "Breakfast",
          nameRu: "Завтрак",
          nameX: "Ertirlik",
          hotelId: 3,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          icon: null,
          nameEn: "Free Wi-Fi",
          nameRu: "Бесплатный Wi-Fi",
          nameX: "Mugt Wi-Fi",
          hotelId: 3,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          icon: null,
          nameEn: "Outdoor swimming pool",
          nameRu: "Открытый бассейн",
          nameX: "Açyk howuz",
          hotelId: 3,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          icon: null,
          nameEn: "SPA (Swimming pool, Salt room, Finnish sauna, Steam bath, Cold shower, Turkish Hammam, Jacuzzi, Ice therapy) – check with the hotel",
          nameRu: "СПА центр (Бассейн, Соляная комната, Финская сауна, Паровая баня, Холодный душ, Джакузи, Ледяная терапия)",
          nameX: "SPA (Basseýn, duz otagy, sauna, türk hammamy, žakuzi, buz terapiýasy)",
          hotelId: 3,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          icon: null,
          nameEn: "Breakfast",
          nameRu: "Завтрак",
          nameX: "Ertirlik",
          hotelId: 4,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          icon: null,
          nameEn: "Free Wi-Fi",
          nameRu: "Бесплатный Wi-Fi",
          nameX: "Mugt Wi-Fi",
          hotelId: 4,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          icon: null,
          nameEn: "SPA, indoor and outdoor swimming pools, gym",
          nameRu: "СПА центр, бассейны летнего и зимнего типа, спорт зал",
          nameX: "SPA, içki we daşky howuzlar, sport zaly",
          hotelId: 4,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
      ],
      {}
    );
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("RoomFeatures", null, {});
  },
};