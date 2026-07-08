import { Socket } from "socket.io";

const sockets = {};

export const socketHandler = async (socket: Socket) => {
  try {
    // console.log('>>>>>>>> socket connection', socket.id);
    socket.on("connect_error", (err) => {
      console.log(`connect_error due to ${err.message}`);
    });

    // Chat
    socket.on("init", ({ roomId }) => {
      // console.log('>>>>>>>> socket join', roomId);
      socket.join(roomId);
    });

    socket.on("message", (message) => {
      socket.to(message.roomId).emit("newMessage", message);
      console.log(" ('>>>>>>>> message received", message);
      // onAddMessage(message);
    });

    socket.on("close", ({ roomId }) => {
      console.log(">>>>>>>> socket leave", roomId);
      socket.leave(roomId);
    });
  } catch (err) {
    console.log(err);
  }
};
