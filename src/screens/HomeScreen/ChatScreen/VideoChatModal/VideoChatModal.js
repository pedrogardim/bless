import React, { useEffect, useState } from 'react';
import { Modal } from 'react-native';
import OutgoingCallScreen from './OutgoingCallScreen';
import IncomingCallScreen from './IncomingCallScreen';
import VideoCallScreen from './VideoCallScreen';

const videoStates = ['INCOMING_CALL', 'OUTGOING_CALL', 'VIDEO_CALL'];

const VideoChatModal = ({
  callState,
  matchId,
  userData,
  onEndCall,
  onAnswerCall,
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(videoStates.indexOf(callState) >= 0);
  }, [callState]);

  console.log(callState);

  return (
    <Modal animationType="slide" visible={isVisible}>
      <RenderVideoComponent
        callState={callState}
        userData={userData}
        onEndCall={onEndCall}
        onAnswerCall={onAnswerCall}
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
