"use strict";
const bcrypt = require("bcryptjs");
require('dotenv').config();
module.exports = {
  up: async (queryInterface, DataTypes) => {
    await queryInterface.bulkInsert(
      "Users",
      [
        {
          firstName: "Test 1",
          lastName: "Test 1 last",
          email: "user1@test.com",
          password: await bcrypt.hash("123456", parseInt(process.env.BCRYPT_ROUND)),
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          firstName: "Test 2",
          lastName: "Test 2 last",
          email: "user2@test.com",
          password: await bcrypt.hash("123456", parseInt(process.env.BCRYPT_ROUND)),
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          firstName: "Akgozel",
          lastName: "Gurbangulyyeva",
          position: "TEF",
          email: "akgozel.gurbangulyyeva@tef-turkmenistan.com",
          password: "$2a$07$U9RkaWG5iecrjDdPNGLbWe0QdNq/p2oGOA6Qy.OnPH7nkoCPHGkcC",
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
      }
      ],
      {}
    );
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("Users", null, {});
  },
};