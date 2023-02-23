import React, { useEffect, useState } from 'react';
import { Modal } from 'react-native';
import OutgoingCallScreen from './OutgoingCallScreen';
import IncomingCallScreen from './IncomingCallScreen';
import VideoCallScreen from './VideoCallScreen';

const videoStates = ['INCOMING_CALL', 'OUTGOING_CALL', 'VIDEO_CALL'];

const VideoChatModal = ({ callState, matchId, userData, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  const onCallEnd = () => {
    onClose();
  };
  const onAnswerCall = () => {
    onClose();
  };

  useEffect(() => {
    setIsVisible(videoStates.indexOf(callState) >= 0);
  }, [callState]);

  console.log(callState);

  return (
    <Modal animationType="slide" visible={isVisible}>
      <RenderVideoComponent
        callState={callState}
        userData={userData}
        onCallEnd={onCallEnd}
        onAnswerCall={onAnswerCall}
      />
    </Modal>
  );
};

const RenderVideoComponent = ({
  callState,
  userData,
  onCallEnd,
  onAnswerCall,
}) => {
  switch (callState) {
    case 'INCOMING_CALL':
      return (
        <IncomingCallScreen
          userData={userData}
          onAnswerCall={onAnswerCall}
          onCallEnd={onCallEnd}
        />
      );
    case 'OUTGOING_CALL':
      return <OutgoingCallScreen userData={userData} onCallEnd={onCallEnd} />;
    case 'VIDEO_CALL':
      return <VideoCallScreen userData={userData} onCallEnd={onCallEnd} />;
    default:
      return null;
  }
};

export default VideoChatModal;
