import { useState, useEffect, useCallback } from 'react';
import { sendPushNotification } from '../../../../utils/notificationsUtils';

console.log('>>>>>> useVideoChatConnection!!');

const useVideoChatConnection = ({ socket, matchId, setCallState }) => {
  useEffect(() => {
    initConnectionVideo();
    return () => {
      closeConnection();
    };
  }, [initConnectionVideo, closeConnection]);

  const initConnectionVideo = useCallback(() => {
    socket.on('newCall', () => {
      console.log('>>>>>>>> newCall');
      setCallState('INCOMING_CALL');
    });

    socket.on('answerCall', () => {
      console.log('>>>>>>>> recebido answerCall');
      setCallState('VIDEO_CALL');
    });

    socket.on('endCall', async () => {
      console.log('>>>>>>>> recebido endCall');
      setCallState(null);
    });
  }, []);

  const closeConnection = useCallback(() => {
    socket.off('newCall');
    socket.off('answerCall');
    socket.off('endCall');
  }, []);

  const startCall = () => {
    socket.emit('newCall', { roomId: matchId, rtcMessage: '' });
    setCallState('OUTGOING_CALL');
  };

  const answerCall = data => {
    console.log('>>>>>>>> emit answerCall');

    socket.emit('answerCall', matchId);
    setCallState('VIDEO_CALL');
  };

  const endCall = async () => {
    console.log('>>>>>>>> emit endCall');
    socket.emit('endCall', matchId);
    setCallState(null);
  };

  return {
    startCall,
    answerCall,
    endCall,
  };
};

export default useVideoChatConnection;
