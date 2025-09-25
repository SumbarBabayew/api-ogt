const { Chat } = require("../../../models");

module.exports = (socket) => {
  socket.on("connection", (io) => {
    console.log("Connected:", io.id);

    io.on("message", async (msg) => {
      if (!msg.from && !msg.to && !msg.msg)
        return new AppError("CHAT not full", 404);
      await Chat.create(msg);

      socket.emit("message", msg);
      console.log("MESSAGE", msg);
    });
  });
};
