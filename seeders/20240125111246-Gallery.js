"use strict";
const bcrypt = require("bcryptjs");
require('dotenv').config();
module.exports = {
  up: async (queryInterface, DataTypes) => {
    await queryInterface.bulkInsert(
      "Galleries",
      [
        {
          title: "TGC 2019",
          cover: "./public/gallery/covers/1.jpg",
          images: "[\"./public/gallery/images/1/1.jpg\",\"./public/gallery/images/1/2.jpg\",\"./public/gallery/images/1/3.jpg\",\"./public/gallery/images/1/4.jpg\",\"./public/gallery/images/1/5.jpg\",\"./public/gallery/images/1/6.jpg\",\"./public/gallery/images/1/7.jpg\",\"./public/gallery/images/1/8.jpg\"]",
          orderNumber: 1,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          title: "OGT 2019",
          cover: "./public/gallery/covers/2.jpg",
          images: "[\"./public/gallery/images/2/1.jpg\",\"./public/gallery/images/2/2.jpg\",\"./public/gallery/images/2/3.jpg\",\"./public/gallery/images/2/4.jpg\",\"./public/gallery/images/2/5.jpg\",\"./public/gallery/images/2/6.jpg\",\"./public/gallery/images/2/7.jpg\",\"./public/gallery/images/2/8.jpg\",\"./public/gallery/images/2/9.jpg\",\"./public/gallery/images/2/10.jpg\",\"./public/gallery/images/2/11.jpg\"]",
          orderNumber: 2,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          title: "CASPIAN ECONOMIC FORUM",
          cover: "./public/gallery/covers/3.jpg",
          images: "[\"./public/gallery/images/3/1.jpg\",\"./public/gallery/images/3/2.jpg\",\"./public/gallery/images/3/3.jpg\",\"./public/gallery/images/3/4.jpg\",\"./public/gallery/images/3/5.jpg\",\"./public/gallery/images/3/6.jpg\",\"./public/gallery/images/3/7.jpg\",\"./public/gallery/images/3/8.jpg\",\"./public/gallery/images/3/9.jpg\"]",
          orderNumber: 3,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          title: "OGT 2020",
          cover: "./public/gallery/covers/4.jpg",
          images: "[\"./public/gallery/images/4/1.jpg\",\"./public/gallery/images/4/2.jpg\",\"./public/gallery/images/4/3.jpg\",\"./public/gallery/images/4/4.jpg\",\"./public/gallery/images/4/5.jpg\",\"./public/gallery/images/4/6.jpg\",\"./public/gallery/images/4/7.jpg\",\"./public/gallery/images/4/8.jpg\",\"./public/gallery/images/4/9.jpg\",\"./public/gallery/images/4/10.jpg\"]",
          orderNumber: 4,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          title: "OGT 2020",
          cover: "./public/gallery/covers/5.jpg",
          images: "[\"./public/gallery/images/5/1.jpg\",\"./public/gallery/images/5/2.jpg\",\"./public/gallery/images/5/3.jpg\",\"./public/gallery/images/5/4.jpg\",\"./public/gallery/images/5/5.jpg\",\"./public/gallery/images/5/6.jpg\",\"./public/gallery/images/5/7.jpg\",\"./public/gallery/images/5/8.jpg\",\"./public/gallery/images/5/9.jpg\",\"./public/gallery/images/5/10.jpg\",\"./public/gallery/images/5/11.jpg\",\"./public/gallery/images/5/12.jpg\",\"./public/gallery/images/5/13.jpg\",\"./public/gallery/images/5/14.jpg\"]",
          orderNumber: 5,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          title: "INTERNATIONAL CONFERENCE",
          cover: "./public/gallery/covers/6.jpg",
          images: "[\"./public/gallery/images/6/1.jpg\",\"./public/gallery/images/6/2.jpg\",\"./public/gallery/images/6/3.jpg\",\"./public/gallery/images/6/4.jpg\",\"./public/gallery/images/6/5.jpg\",\"./public/gallery/images/6/6.jpg\",\"./public/gallery/images/6/7.jpg\",\"./public/gallery/images/6/8.jpg\",\"./public/gallery/images/6/9.jpg\",\"./public/gallery/images/6/10.jpg\",\"./public/gallery/images/6/11.jpg\"]",
          orderNumber: 6,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          title: "OGT 2021 IIF",
          cover: "./public/gallery/covers/7.jpg",
          images: "[\"./public/gallery/images/7/1.jpg\",\"./public/gallery/images/7/2.jpg\",\"./public/gallery/images/7/3.jpg\",\"./public/gallery/images/7/4.jpg\",\"./public/gallery/images/7/5.jpg\",\"./public/gallery/images/7/6.jpg\",\"./public/gallery/images/7/7.jpg\",\"./public/gallery/images/7/8.jpg\",\"./public/gallery/images/7/9.jpg\",\"./public/gallery/images/7/10.jpg\",\"./public/gallery/images/7/11.jpg\"]",
          orderNumber: 7,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          title: "OGT 2021",
          cover: "./public/gallery/covers/8.jpg",
          images: "[\"./public/gallery/images/8/1.jpg\",\"./public/gallery/images/8/2.jpg\",\"./public/gallery/images/8/3.jpg\",\"./public/gallery/images/8/4.jpg\",\"./public/gallery/images/8/5.jpg\",\"./public/gallery/images/8/6.jpg\",\"./public/gallery/images/8/7.jpg\",\"./public/gallery/images/8/8.jpg\",\"./public/gallery/images/8/9.jpg\",\"./public/gallery/images/8/10.jpg\",\"./public/gallery/images/8/11.jpg\",\"./public/gallery/images/8/12.jpg\",\"./public/gallery/images/8/13.jpg\",\"./public/gallery/images/8/14.jpg\",\"./public/gallery/images/8/15.jpg\",\"./public/gallery/images/8/16.jpg\",\"./public/gallery/images/8/17.jpg\",\"./public/gallery/images/8/18.jpg\",\"./public/gallery/images/8/19.jpg\",\"./public/gallery/images/8/20.jpg\",\"./public/gallery/images/8/21.jpg\"]",
          orderNumber: 8,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          title: "OGT 2022 IIF",
          cover: "./public/gallery/covers/9.png",
          images: "[\"./public/gallery/images/9/1.jpg\",\"./public/gallery/images/9/2.jpg\",\"./public/gallery/images/9/3.jpg\",\"./public/gallery/images/9/4.jpg\",\"./public/gallery/images/9/5.jpg\",\"./public/gallery/images/9/6.jpg\",\"./public/gallery/images/9/7.jpg\",\"./public/gallery/images/9/8.jpg\",\"./public/gallery/images/9/9.jpg\",\"./public/gallery/images/9/10.jpg\",\"./public/gallery/images/9/11.jpg\",\"./public/gallery/images/9/12.jpg\",\"./public/gallery/images/9/13.jpg\",\"./public/gallery/images/9/14.jpg\",\"./public/gallery/images/9/15.jpg\",\"./public/gallery/images/9/16.jpg\",\"./public/gallery/images/9/17.jpg\",\"./public/gallery/images/9/18.jpg\",\"./public/gallery/images/9/19.jpg\",\"./public/gallery/images/9/20.jpg\",\"./public/gallery/images/9/21.jpg\"]",
          orderNumber: 9,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          title: "OGT 2022 ISC",
          cover: "./public/gallery/covers/10.jpg",
          images: "[\"./public/gallery/images/10/1.jpg\",\"./public/gallery/images/10/2.jpg\",\"./public/gallery/images/10/3.jpg\",\"./public/gallery/images/10/4.jpg\",\"./public/gallery/images/10/5.jpg\",\"./public/gallery/images/10/6.jpg\",\"./public/gallery/images/10/7.jpg\",\"./public/gallery/images/10/8.jpg\",\"./public/gallery/images/10/9.jpg\",\"./public/gallery/images/10/10.jpg\",\"./public/gallery/images/10/11.jpg\",\"./public/gallery/images/10/12.jpg\",\"./public/gallery/images/10/13.jpg\"]",
          orderNumber: 10,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          title: "OGT 2022 & Expo",
          cover: "./public/gallery/covers/11.jpg",
          images: "[\"./public/gallery/images/11/1.jpg\",\"./public/gallery/images/11/2.jpg\",\"./public/gallery/images/11/3.jpg\",\"./public/gallery/images/11/4.jpg\",\"./public/gallery/images/11/5.jpg\",\"./public/gallery/images/11/6.jpg\",\"./public/gallery/images/11/7.jpg\",\"./public/gallery/images/11/8.jpg\",\"./public/gallery/images/11/9.jpg\",\"./public/gallery/images/11/10.jpg\",\"./public/gallery/images/11/11.jpg\",\"./public/gallery/images/11/12.jpg\",\"./public/gallery/images/11/13.jpg\",\"./public/gallery/images/11/14.jpg\"]",
          orderNumber: 11,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          title: "OGT 2023 IIF",
          cover: "./public/gallery/covers/12.jpg",
          images: "[\"./public/gallery/images/12/1.jpg\",\"./public/gallery/images/12/2.jpg\",\"./public/gallery/images/12/3.jpg\",\"./public/gallery/images/12/4.jpg\",\"./public/gallery/images/12/5.jpg\",\"./public/gallery/images/12/6.jpg\",\"./public/gallery/images/12/7.jpg\",\"./public/gallery/images/12/9.jpg\",\"./public/gallery/images/12/10.jpg\",\"./public/gallery/images/12/11.jpg\",\"./public/gallery/images/12/12.jpg\",\"./public/gallery/images/12/13.jpg\",\"./public/gallery/images/12/14.jpg\",\"./public/gallery/images/12/15.jpg\",\"./public/gallery/images/12/16.jpg\",\"./public/gallery/images/12/17.jpg\"]",
          orderNumber: 12,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          title: "OGT 2023 ISC",
          cover: "./public/gallery/covers/13.jpg",
          images: "[\"./public/gallery/images/13/1.jpg\",\"./public/gallery/images/13/2.jpg\",\"./public/gallery/images/13/3.jpg\",\"./public/gallery/images/13/4.jpg\",\"./public/gallery/images/13/5.jpg\",\"./public/gallery/images/13/6.jpg\",\"./public/gallery/images/13/7.jpg\",\"./public/gallery/images/13/8.jpg\",\"./public/gallery/images/13/9.jpg\",\"./public/gallery/images/13/10.jpg\",\"./public/gallery/images/13/11.jpg\",\"./public/gallery/images/13/12.jpg\",\"./public/gallery/images/13/13.jpg\",\"./public/gallery/images/13/14.jpg\",\"./public/gallery/images/13/15.jpg\",\"./public/gallery/images/13/16.jpg\"]",
          orderNumber: 13,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
      ],
      {}
    );
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("Galleries", null, {});
  }
}