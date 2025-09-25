"use strict";
const bcrypt = require("bcryptjs");
require('dotenv').config();
module.exports = {
  up: async (queryInterface, DataTypes) => {
    await queryInterface.bulkInsert(
      "HomePdfs",
      [{
        nameEn: "Brochure",
        nameRu: "Брошюра",
        nameX: "OGT Brochure",
        orderNumber: 1,
        fileEnUrl: "https://ogt-turkmenistan.com/storage/app/media/OGT%20brochure/brochure_teif2024_eng.pdf",
        fileRuUrl: "https://ogt-turkmenistan.com/storage/app/media/OGT%20brochure/brochure_teif2024_ru.pdf",
        fileXUrl: "https://ogt-turkmenistan.com/storage/app/media/OGT%20brochure/brochure_teif2024_eng.pdf",
        image: "./public/pdf/0ef56f84-2322-4a2c-8b14-5bcf8c7fb66e.webp",
        createdAt: DataTypes.fn("now"),
        updatedAt: DataTypes.fn("now"),
      },
      {
        nameEn: "Agenda",
        nameRu: "Программа",
        nameX: "Ordre du jour",
        orderNumber: 2,
        fileEnUrl: "https://ogt-turkmenistan.com/storage/app/media/agenda/agenda_teif2024_eng.pdf",
        fileRuUrl: "https://ogt-turkmenistan.com/storage/app/media/agenda/agenda_teif2024_ru.pdf",
        fileXUrl: "https://ogt-turkmenistan.com/storage/app/media/agenda/agenda_teif2024_fr.pdf",
        image: "./public/pdf/68b43428-de99-4892-9c1d-5b6591d59579.webp",
        createdAt: DataTypes.fn("now"),
        updatedAt: DataTypes.fn("now"),
      },
      {
        nameEn: "Travel & Accomodation Guide",
        nameRu: "Гид по Поездке и Проживанию",
        nameX: "Guide pour le voyage et l’hébergement",
        orderNumber: 3,
        fileEnUrl: "https://ogt-turkmenistan.com/storage/app/media/travel/accommodation_guide_en.pdf",
        fileRuUrl: "https://ogt-turkmenistan.com/storage/app/media/travel/accommodation_guide_ru.pdf",
        fileXUrl: "https://ogt-turkmenistan.com/storage/app/media/travel/accommodation_guide_en.pdf",
        image: "./public/pdf/39149dff-da82-4105-97c5-4d54add8ebea.webp",
        createdAt: DataTypes.fn("now"),
        updatedAt: DataTypes.fn("now"),
      },

      {
        nameEn: "Participants",
        nameRu: "Список участников",
        nameX: "Liste des participants",
        orderNumber: 4,
        fileEnUrl: "https://ogt-turkmenistan.com/storage/app/media/participants/list_of_participants_en.pdf",
        fileRuUrl: "https://ogt-turkmenistan.com/storage/app/media/participants/list_of_participants_ru.pdf",
        fileXUrl: "https://ogt-turkmenistan.com/storage/app/media/participants/list_of_participants_fr.pdf",
        image: "./public/pdf/0f37fbc7-9096-4166-b93f-caa35ea10e7b.webp",
        createdAt: DataTypes.fn("now"),
        updatedAt: DataTypes.fn("now"),
      },
      ],
      {}
    );
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("HomePdfs", null, {});
  },
};