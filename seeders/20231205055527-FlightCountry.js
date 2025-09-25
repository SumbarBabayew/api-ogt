"use strict";
const bcrypt = require("bcryptjs");
require('dotenv').config();
module.exports = {
  up: async (queryInterface, DataTypes) => {
    await queryInterface.bulkInsert(
      "FlightCountries",
      [
        {
          nameEn: "Ashgabat, Turkmenistan",
          nameRu: "Ашхабад, Туркменистан",
          nameX: "Aşgabat, Türkmenistan",
          code: "ASB",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "Beijing, China",
          nameRu: "Пекин, Китай",
          nameX: "Pekin, Hytaý",
          code: "PEK",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "Delhi, India",
          nameRu: "Дели, Индия",
          nameX: "Deli, Hindistan",
          code: "DEL",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "Dubai, UAE",
          nameRu: "Дубай, ОАЭ",
          nameX: "Dubaý, BAE",
          code: "DXB",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "Frankfurt - Main, Germany",
          nameRu: "Франкфурт-Майн, Германия",
          nameX: "Frankfurt, Germaniýa",
          code: "FRA",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "Istanbul, Turkey",
          nameRu: "Стамбул, Турция",
          nameX: "Stambul, Türkiýe",
          code: "IST",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "Kazan, Russian Federation",
          nameRu: "Казань, Российская Федерация",
          nameX: "Kazan, Russiýa Federasiýasy",
          code: "KZN",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "London, UK",
          nameRu: "Лондон, Великобритания",
          nameX: "London, Beýik Britaniýa",
          code: "LHR",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "Milan, Italy",
          nameRu: "Милан, Италия",
          nameX: "Milan, Italiýa",
          code: "MXP",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "Ho Chi Minh, Vietnam",
          nameRu: "Хошимин, Вьетнам",
          nameX: "Ho Chi Minh, Wýetnam",
          code: "SGN",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          nameEn: "Moscow, Russian Federation",
          nameRu: "Москва, Российская Федерация",
          nameX: "Moskwa, Russiýa Federasiýasy",
          code: "DME",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
      ],
      {}
    );
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("FlightCountries", null, {});
  },
};