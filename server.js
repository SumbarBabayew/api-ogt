const express = require("express");
const path = require("path");

const app = require("./app");
const { Server } = require("socket.io");
const { mailto } = require("./utils/mailer");
const {
  addFriend,
  authorizeUser,
  dm,
  cm,
  initializeUser,
  onDisconnect,
} = require("./controllers/socket.controller");
const { Sequelize, sequelize } = require("./models");
require("dotenv").config();

const PORT = process.env.PORT || 55888;

// ✅ Даем доступ к файлам из папки /public
app.use("/public", express.static(path.join(__dirname, "public")));

const server = app.listen(PORT, "0.0.0.0", async () => {
  await sequelize.authenticate();
  await sequelize.sync();
  console.log(`✅ Connected to DB and listening on http://0.0.0.0:${PORT}...`);
});

process.on("unhandledRejection", (err) => {
  console.error("❌ Error is: ", err);
  server.close(() => {
    process.exit(1);
  });
});

const io = new Server(server, { cors: { origin: "*" } });

io.use(authorizeUser);

io.on("connect", (socket) => {
  initializeUser(socket);

  socket.on("add_friend", (friendName, cb) => {
    addFriend(socket, friendName, cb);
  });

  socket.on("dm", (message) => dm(socket, message));
  socket.on("cm", (message) => cm(socket, message));

  socket.on("disconnect", () => onDisconnect(socket));
});
