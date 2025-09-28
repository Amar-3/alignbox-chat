const Message = require("../models/messageModel");

function chatSocket(io) {
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // Send previous messages
    Message.getAll((err, rows) => {
      if (!err) socket.emit("loadMessages", rows);
    });

    // Listen for new chat messages
    socket.on("chatMessage", (data) => {
      const username = data.username || "Anonymous";
      const message = data.message || "";
      Message.create(username, message, (err, result) => {
        if (!err) {
          const payload = { id: result.insertId, username, message, timestamp: new Date() };
          io.emit("chatMessage", payload);
        }
      });
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
}

module.exports = chatSocket;
