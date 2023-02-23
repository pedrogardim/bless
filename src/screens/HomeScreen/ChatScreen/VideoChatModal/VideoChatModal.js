import React from 'react';
import { Modal } from 'react-native';
import OutgoingCallScreen from './OutgoingCallScreen';
import IncomingCallScreen from './IncomingCallScreen';

import 'dayjs/locale/pt';

const RenderVideoComponent = ({
  callState,
  userData,
  onCallEndHandler,
  onAnswerCallHandler,
}) => {
  switch (callState) {
    case 'INCOMING_CALL':
      return (
        <IncomingCallScreen
          userData={userData}
          onAnswerCall={onAnswerCallHandler}
          onCallEnd={onCallEndHandler}
        />
      );
    case 'OUTGOING_CALL':
      return (
        <OutgoingCallScreen userData={userData} onCallEnd={onCallEndHandler} />
      );
    case 'VIDEO_CALL':
      // return WebrtcRoomScreen();
      break;
    default:
      return null;
  }
};

const VideoChatModal = ({
  isVisible,
  callState,
  matchId,
  userData,
  onClose,
}) => {
  const onCallEndHandler = () => {
    onClose();
  };
  const onAnswerCallHandler = () => {
    onClose();
  };

  console.log(callState);
  return (
    <Modal animationType="slide" visible={isVisible}>
      <RenderVideoComponent
        callState={callState}
        userData={userData}
        onCallEndHandler={onCallEndHandler}
        onAnswerCallHandler={onAnswerCallHandler}
      />
    </Modal>
  );
};

export default VideoChatModal;
