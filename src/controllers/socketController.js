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

    // Chat
    socket.on('init', roomId => {
      // console.log('>>>>>>>> socket join', matchId);
      socket.join(roomId);
    });

    socket.on('message', message => {
      socket.to(message.conversationId).emit('newMessage', message);
      // console.log(" ('>>>>>>>> message received", message);

      onAddMessage(message);
    });

    // VideoChat
    socket.on('newCall', ({ roomId, rtcMessage }) => {
      socket.to(roomId).emit('newCall', { rtcMessage });
    });

    socket.on('endCall', roomId => {
      // console.log('>>>>>>>> endCall', roomId);
      socket.to(roomId).emit('endCall');
    });

    socket.on('answerCall', ({ roomId, rtcMessage }) => {
      socket.to(roomId).emit('callAnswered', { rtcMessage });
    });

    socket.on('ICEcandidate', ({ roomId, rtcMessage }) => {
      console.log('>>>>>>>> ICEcandidate', roomId, rtcMessage);
      socket.to(roomId).emit('ICEcandidate', { rtcMessage });
    });

    socket.on('close', roomId => {
      // console.log('>>>>>>>> socket leave', matchId);
      socket.leave(roomId);
    });
  } catch (err) {
    throw boom.boomify(err);
  }
};
