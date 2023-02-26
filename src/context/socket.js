import React from 'react';

import socketio from 'socket.io-client';
import config from '../config';

export const socket = socketio.connect(config.socketUrl);
export const SocketContext = React.createContext();

export const SocketProvider = props => {
  console.log('>> SocketProvider');
  return (
    <SocketContext.Provider value={socket}>
      {props.children}
    </SocketContext.Provider>
  );
};
