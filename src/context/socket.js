import React from 'react';
import Constants from 'expo-constants';

import { io } from 'socket.io-client';

export const socket = io(Constants.expoConfig.extra.socketUrl);

console.log(
  '>>>>>>>>>>>>>>>>>>> Constants.expoConfig.extra.socketUrl',
  Constants.expoConfig.extra.socketUrl,
);
export const SocketContext = React.createContext();

export const SocketProvider = props => {
  return (
    <SocketContext.Provider value={socket}>
      {props.children}
    </SocketContext.Provider>
  );
};
