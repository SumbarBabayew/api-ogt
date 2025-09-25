"use strict";
const bcrypt = require("bcryptjs");
require('dotenv').config();
module.exports = {
  up: async (queryInterface, DataTypes) => {
    await queryInterface.bulkInsert(
      "Partners",
      [
        {
          partnerTypeEn: "Premier partner",
          partnerTypeRu: "Premier partner",
          partnerTypeX: "",
          orderNumber: 1,
          image: "./public/partners/129ec30b-8483-43dd-a47c-9fa80e5c83af.webp",
          siteUrl: null,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          partnerTypeEn: "Diamond Partner",
          partnerTypeRu: "Diamond Partner",
          partnerTypeX: "",
          orderNumber: 2,
          image: "./public/partners/4c5ff6b1-abb6-42ae-89f9-cece89351eb9.webp",
          siteUrl: "https://www.caspianls.com/",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          partnerTypeEn: "Platinum partner",
          partnerTypeRu: "Platinum partner",
          partnerTypeX: "",
          orderNumber: 3,
          image: "./public/partners/352100f7-6138-45db-8cc3-28b368f17d1d.webp",
          siteUrl: "https://www.cnpc.com.cn/en/",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          partnerTypeEn: "Bronze partner",
          partnerTypeRu: "Bronze partner",
          partnerTypeX: "",
          orderNumber: 4,
          image: "./public/partners/31a1f455-5724-43ce-8709-888f5c386e60.webp",
          siteUrl: null,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          partnerTypeEn: "Gold partner",
          partnerTypeRu: "Gold partner",
          partnerTypeX: "",
          orderNumber: 5,
          image: "./public/partners/19e178b5-c124-493b-be8c-8c6c7689a656.webp",
          siteUrl: "https://www.petronas.com/",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          partnerTypeEn: "Gold partner",
          partnerTypeRu: "Gold partner",
          partnerTypeX: "",
          orderNumber: 6,
          image: "./public/partners/be2f3d09-9f3a-4ed2-8020-613f19788396.webp",
          siteUrl: null,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          partnerTypeEn: "Silver partner",
          partnerTypeRu: "Silver partner",
          partnerTypeX: "",
          orderNumber: 7,
          image: "./public/partners/d4f1c635-4221-4a43-abde-9f7c229055df.webp",
          siteUrl: "https://hec.co.kr/",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          partnerTypeEn: "Silver partner",
          partnerTypeRu: "Silver partner",
          partnerTypeX: "",
          orderNumber: 8,
          image: "./public/partners/5bd81aa0-51f9-44c1-aea8-333c5a241b9b.webp",
          siteUrl: "https://yng-group.com/",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          partnerTypeEn: "Silver partner",
          partnerTypeRu: "Silver partner",
          partnerTypeX: "",
          orderNumber: 9,
          image: "./public/partners/146fcd88-f322-4efd-a68d-d9ee738bee68.webp",
          siteUrl: "https://www.enoc.com/en/",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          partnerTypeEn: "Bronze partner",
          partnerTypeRu: "Bronze partner",
          partnerTypeX: "",
          orderNumber: 10,
          image: "./public/partners/55574f17-cb46-4ec4-895f-9938c111c990.webp",
          siteUrl: "https://www.lxinternational.com/en",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          partnerTypeEn: "Bronze partner",
          partnerTypeRu: "Bronze partner",
          partnerTypeX: "",
          orderNumber: 11,
          image: "./public/partners/4e6439e1-f0a5-462c-8780-bd8e0f3e55fd.webp",
          siteUrl: null,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          partnerTypeEn: "Bronze partner",
          partnerTypeRu: "Bronze partner",
          partnerTypeX: "",
          orderNumber: 12,
          image: "./public/partners/bdbc8611-c37f-43cd-b1ba-2b419c9a1ac0.webp",
          siteUrl: "https://www.sptenergygroup.com/",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          partnerTypeEn: "Media partner",
          partnerTypeRu: "Media partner",
          partnerTypeX: "",
          orderNumber: 13,
          image: "./public/partners/2d5696ab-7729-418d-bbbe-8d8e7c74740a.webp",
          siteUrl: "https://orient.tm/en",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          partnerTypeEn: "Media partner",
          partnerTypeRu: "Media partner",
          partnerTypeX: "",
          orderNumber: 14,
          image: "./public/partners/00a83027-2522-4831-9e44-2d5b0c00956d.webp",
          siteUrl: null,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          partnerTypeEn: "Media partner",
          partnerTypeRu: "Media partner",
          partnerTypeX: "",
          orderNumber: 15,
          image: "./public/partners/844dbb3b-b64b-489d-ae1c-0b3dec898984.webp",
          siteUrl: null,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          partnerTypeEn: "Media partner",
          partnerTypeRu: "Media partner",
          partnerTypeX: "",
          orderNumber: 16,
          image: "./public/partners/4d45e3b3-0631-49bf-889d-861d5d308e69.webp",
          siteUrl: "https://www.trtturk.com.tr/",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          partnerTypeEn: "Media partner",
          partnerTypeRu: "Media partner",
          partnerTypeX: "",
          orderNumber: 17,
          image: "./public/partners/eeb47c90-f955-4061-993a-46711c5478ee.webp",
          siteUrl: "https://business.com.tm/",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          partnerTypeEn: "Media partner",
          partnerTypeRu: "Media partner",
          partnerTypeX: "",
          orderNumber: 18,
          image: "./public/partners/1e9c54d4-2e02-4a0c-85c0-d0819ec6f50a.webp",
          siteUrl: "https://www.argusmedia.com/en/",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          partnerTypeEn: "Media partner",
          partnerTypeRu: "Media partner",
          partnerTypeX: "",
          orderNumber: 19,
          image: "./public/partners/93a5213c-4559-47a4-af7c-d5a5859680bf.webp",
          siteUrl: "https://www.spglobal.com/commodityinsights/en/contributors/945198/sp-global-platts",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          partnerTypeEn: "Media partner",
          partnerTypeRu: "Media partner",
          partnerTypeX: "",
          orderNumber: 20,
          image: "./public/partners/ad33f8d0-81ab-4b8d-8a2e-2350bdae7820.webp",
          siteUrl: "https://www.france24.com/en/live",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          partnerTypeEn: "Media partner",
          partnerTypeRu: "Media partner",
          partnerTypeX: "",
          orderNumber: 21,
          image: "./public/partners/5485c37d-1eba-4732-9a52-8333ad9fe496.webp",
          siteUrl: "https://www.lefigaro.fr/",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          partnerTypeEn: "Media partner",
          partnerTypeRu: "Media partner",
          partnerTypeX: "",
          orderNumber: 22,
          image: "./public/partners/af37c310-774b-4461-9f95-3a43c76a5133.webp",
          siteUrl: "https://en.aswaqpress.com/",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          partnerTypeEn: "Media partner",
          partnerTypeRu: "Media partner",
          partnerTypeX: "",
          orderNumber: 23,
          image: "./public/partners/23f817c2-db6d-4dd8-a3d7-9d4d79e7596f.webp",
          siteUrl: "https://en.aswaqpress.com/",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          partnerTypeEn: "Media partner",
          partnerTypeRu: "Media partner",
          partnerTypeX: "",
          orderNumber: 24,
          image: "./public/partners/a3a7981f-3d5d-48cd-9da2-62cdc027d454.webp",
          siteUrl: "https://www.specialeurasia.com/",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          partnerTypeEn: "Media partner",
          partnerTypeRu: "Media partner",
          partnerTypeX: "",
          orderNumber: 25,
          image: "./public/partners/69507fbd-9664-4b4a-932a-5714abcc8ef6.webp",
          siteUrl: null,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        },
        {
          partnerTypeEn: "Media partner",
          partnerTypeRu: "Media partner",
          partnerTypeX: "",
          orderNumber: 26,
          image: "./public/partners/7ec176fb-ff62-45df-802b-800c0490ab50.webp",
          siteUrl: "http://www.newscentralasia.net/",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now")
        }
      ],
      {}
    );
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("Partners", null, {});
  },
};