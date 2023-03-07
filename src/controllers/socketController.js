import { onAddMessage } from './messageController.js';
import { completeRoom } from './authController.js';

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
      // console.log(" ('>>>>>>>> message received", message);
      onAddMessage(message);
    });

    // VideoChat
    socket.on('newCall', ({ roomId }) => {
      // console.log('>>>>>>>> newCall', roomId);
      socket.to(roomId).emit('newCall');
    });

    socket.on('endCall', ({ roomId }) => {
      // console.log('>>>>>>>> endCall', roomId);
      socket.to(roomId).emit('endCall');
      completeRoom(roomId);
    });

    socket.on('answerCall', ({ roomId }) => {
      socket.to(roomId).emit('callAnswered');
    });

    socket.on('setRemoteCam', ({ roomId, remoteCamState }) => {
      // console.log('>>>>>>>> setRemoteCam', remoteCamState);
      socket.to(roomId).emit('setRemoteCam', remoteCamState);
    });

    socket.on('close', ({ roomId }) => {
      // console.log('>>>>>>>> socket leave', roomId);
      socket.leave(roomId);
    });
  } catch (err) {
    throw boom.boomify(err);
  }
};
