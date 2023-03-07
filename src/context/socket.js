import React from 'react';
import Constants from 'expo-constants';

import socketio from 'socket.io-client';

export const socket = socketio.connect(Constants.expoConfig.extra.socketUrl);
export const SocketContext = React.createContext();

export const SocketProvider = props => {
  return (
    <SocketContext.Provider value={socket}>
      {props.children}
    </SocketContext.Provider>
  );
};
