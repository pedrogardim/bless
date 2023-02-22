import { onAddMessage } from './messageController.js';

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

    socket.on('init', matchId => {
      // console.log('>>>>>>>> socket join', matchId);
      socket.join(matchId);
    });

    socket.on('message', message => {
      socket.to(message.conversationId).emit('message', message);
      // console.log(" ('>>>>>>>> message received", message);

      onAddMessage(message);
    });

    socket.on('close', matchId => {
      // console.log('>>>>>>>> socket leave', matchId);
      socket.leave(matchId);
    });
  } catch (err) {
    throw boom.boomify(err);
  }
};
