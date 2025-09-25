"use strict";
const bcrypt = require("bcryptjs");
require('dotenv').config();
module.exports = {
  up: async (queryInterface, DataTypes) => {
    await queryInterface.bulkInsert(
      "Participants",
      [
        {
          siteUrl: "https://buriedhill.com/",
          image: "./public/participants/Burried_hill_180x134.png",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          siteUrl: "https://buriedhill.com/",
          image: "./public/participants/siemens_180x134.png",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          siteUrl: "https://www.globalgascentre.org/",
          image: "./public/participants/global_gas_center_180x134.png",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          siteUrl: "https://totalenergies.com/",
          image: "./public/participants/totalenergies_180x134.png",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          siteUrl: "https://www.adnoc.ae/",
          image: "./public/participants/adnoc_180x134.png",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          siteUrl: "https://m.daewooenc.com/eng/main",
          image: "./public/participants/daewoo_180x134.png",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          siteUrl: "https://www.isdb.org/",
          image: "./public/participants/IsDB_180x134.png",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          siteUrl: "https://www.dewa.gov.ae/en/",
          image: "./public/participants/dewa_180x134.png",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          siteUrl: "https://www.spglobal.com/commodityinsights/en",
          image: "./public/participants/sp_global_180x134.png",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          siteUrl: "https://turkmenistan.un.org/en",
          image: "./public/participants/UN_180x134.png",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          siteUrl: "https://www.ghgsat.com/en/",
          image: "./public/participants/ghgsat_180x134.png",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          siteUrl: "https://www.ogci.com/",
          image: "./public/participants/ogci_180x134.png",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          siteUrl: "https://www.carbonlimit.com/",
          image: "./public/participants/carbon_180x134.png",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          siteUrl: "http://95.85.124.64/tk",
          image: "./public/participants/foreign_affairs_180x134.png",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          siteUrl: "https://www.imperial.ac.uk/grantham/about-us/see-our-vacancies/research-council-fellowships/?gclid=Cj0KCQjw_r6hBhDdARIsAMIDhV_qwb9YcfVj9SHZVB6oJgUFw5I_lkhH2zGcSBydKhm3Bk1v2abVphAaAs2QEALw_wcB",
          image: "./public/participants/imperial_london_180x134.png",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          siteUrl: "https://www.usaid.gov/",
          image: "./public/participants/usaid_180x134.png",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          siteUrl: "https://www.irena.org/",
          image: "./public/participants/irena_180x134.png",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          siteUrl: "https://www.ocpgroup.ma/",
          image: "./public/participants/OCP_180x134.png",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          siteUrl: "https://www.topsoe.com/",
          image: "./public/participants/topsoe_180x134.png",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          siteUrl: "https://www.mairetecnimont.com/en/",
          image: "./public/participants/maire_180x134.png",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          siteUrl: "https://www.mitsubishi.com/en/",
          image: "./public/participants/mitsubishi_180x134.png",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          siteUrl: "https://eurasiadrilling.com/",
          image: "./public/participants/eurasia_drilling_180x134.png",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          siteUrl: "https://www.dubaichamber.com/en/home/",
          image: "./public/participants/dubai_chamber_180x134.png",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          siteUrl: "https://www.samsungengineering.com/",
          image: "./public/participants/samsung_180x134.png",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          siteUrl: "https://www.calikenerji.com/",
          image: "./public/participants/alik_180x134.png",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          siteUrl: "https://www.spe.org",
          image: "./public/participants/spe_180x134.png",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
      ],
      {}
    );
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("Participants", null, {});
  },
};