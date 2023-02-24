import React, { useEffect, useState } from 'react';
import { Modal } from 'react-native';
import OutgoingCallScreen from './OutgoingCallScreen';
import IncomingCallScreen from './IncomingCallScreen';
import VideoCallScreen from './VideoCallScreen';
import useVideoChatConnection from './useVideoChatConnection';

const videoStates = ['INCOMING_CALL', 'OUTGOING_CALL', 'VIDEO_CALL'];

const VideoChatModal = ({
  socket,
  matchId,
  userData,
  callState,
  setCallState,
}) => {
  const { startCall, answerCall, endCall } = useVideoChatConnection({
    socket,
    matchId,
    setCallState,
  });

  useEffect(() => {
    if (callState === 'OUTGOING_CALL') {
      startCall();
    }
  }, [callState, startCall]);

  console.log('callState', callState);

  const checkIsVisible = () => videoStates.indexOf(callState) >= 0;
  return (
    <Modal animationType="slide" visible={checkIsVisible()}>
      <RenderVideoComponent
        callState={callState}
        userData={userData}
        onEndCall={endCall}
        onAnswerCall={answerCall}
      />
    </Modal>
  );
};

const RenderVideoComponent = ({
  callState,
  userData,
  onEndCall,
  onAnswerCall,
}) => {
  switch (callState) {
    case 'INCOMING_CALL':
      return (
        <IncomingCallScreen
          userData={userData}
          onAnswerCall={onAnswerCall}
          onEndCall={onEndCall}
        />
      );
    case 'OUTGOING_CALL':
      return <OutgoingCallScreen userData={userData} onEndCall={onEndCall} />;
    case 'VIDEO_CALL':
      return <VideoCallScreen userData={userData} onEndCall={onEndCall} />;
    default:
      return null;
  }
};

export default VideoChatModal;
