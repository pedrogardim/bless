const sockets = {};
export const socketMiddleware = (socket, next) => {
  if (socket.handshake.query) {
    let callerId = socket.handshake.query.callerId;
    socket.user = callerId;
    next();
  }
};

export const socketHandler = async socket => {
  try {
    // console.log('>>>>>>>> socket connection', socket.id);
    socket.on('connect_error', err => {
      console.log(`connect_error due to ${err.message}`);
    });

    // Chat
    socket.on('init', ({ roomId }) => {
      // console.log('>>>>>>>> socket join', roomId);
      socket.join(roomId);
    });

    socket.on('message', message => {
      socket.to(message.roomId).emit('newMessage', message);
      console.log(" ('>>>>>>>> message received", message);
      // onAddMessage(message);
    });

    socket.on('close', ({ roomId }) => {
      console.log('>>>>>>>> socket leave', roomId);
      socket.leave(roomId);
    });
  } catch (err) {
    console.log(err);
  }
};
