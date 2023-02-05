import { onAddMessage } from "./messageController.js";

const sockets = {};

export const socketHandler = async (socket) => {
  try {
    console.log("socket connection", socket.id);

    socket.on("connect_error", (err) => {
      console.log(`connect_error due to ${err.message}`);
    });

    socket.on("init", (userId) => {
      console.log("socket init", userId);
      sockets[userId.senderId] = socket;
    });

    socket.on("message", (message) => {
      if (sockets[message.receiverId]) {
        sockets[message.receiverId].emit("message", message);
      }

      // console.log("message received", message);
      //salva mensagem
      onAddMessage(message);
    });

    socket.on("isTyping", (message) => {
      if (sockets[message.receiverId]) {
        sockets[message.receiverId].emit("isTyping", message);
      }
    });

    socket.on("close", (userId) => {
      console.log("socket disconnect", userId);

      delete sockets[userId.senderId];
    });
  } catch (err) {
    throw boom.boomify(err);
  }
};
