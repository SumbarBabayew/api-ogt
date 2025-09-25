"use strict";
require('dotenv').config();
module.exports = {
  up: async (queryInterface, DataTypes) => {
    await queryInterface.bulkInsert(
      "AvailableFlights",
      [
        {
          departureTime: "2024-10-21T23:55",
          landingTime: "2024-10-22T03:25",
          startId: 4,
          destinationId: 1,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          departureTime: "2024-10-22T20:15",
          landingTime: "2024-10-23T01:55",
          startId: 6,
          destinationId: 1,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          departureTime: "2024-10-23T19:00",
          landingTime: "2024-10-24T03:40",
          startId: 5,
          destinationId: 1,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          departureTime: "2024-10-21T04:25",
          landingTime: "2024-10-21T10:35",
          startId: 11,
          destinationId: 1,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          departureTime: "2024-10-23T17:05",
          landingTime: "2024-10-24T02:55",
          startId: 8,
          destinationId: 1,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          departureTime: "2024-10-19T16:30",
          landingTime: "2024-10-20T01:55",
          startId: 9,
          destinationId: 1,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          departureTime: "2024-10-23T03:30",
          landingTime: "2024-10-23T10:00",
          startId: 10,
          destinationId: 1,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          departureTime: "2024-10-20T13:50",
          landingTime: "2024-10-20T18:30",
          startId: 2,
          destinationId: 1,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          departureTime: "2024-10-27T04:55",
          landingTime: "2024-10-27T06:40",
          startId: 1,
          destinationId: 4,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          departureTime: "2024-10-26T03:15",
          landingTime: "2024-10-26T05:25",
          startId: 1,
          destinationId: 6,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          departureTime: "2024-10-26T11:40",
          landingTime: "2024-10-26T15:00",
          startId: 1,
          destinationId: 5,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          departureTime: "2024-10-28T00:05",
          landingTime: "2024-10-28T02:25",
          startId: 1,
          destinationId: 11,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          departureTime: "2024-10-26T12:30",
          landingTime: "2024-10-26T15:40",
          startId: 1,
          destinationId: 8,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          departureTime: "2024-10-26T11:30",
          landingTime: "2024-10-26T14:30",
          startId: 1,
          destinationId: 9,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          departureTime: "2024-10-23T15:10",
          landingTime: "2024-10-23T01:30",
          startId: 1,
          destinationId: 10,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        },
        {
          departureTime: "2024-10-27T03:25",
          landingTime: "2024-10-27T12:20",
          startId: 1,
          destinationId: 2,
          createdAt: DataTypes.fn("now"),
          updatedAt: DataTypes.fn("now"),
        }
      ],
      {}
    );
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("AvailableFlights", null, {});
  },
};