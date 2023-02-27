import React, { useEffect, useState } from 'react';
import OutgoingCallScreen from './OutgoingCallScreen';
import IncomingCallScreen from './IncomingCallScreen';
import CallScreen from './CallScreen';
import useVideoChatConnection from '@hooks/useVideoChatConnection';

const VideoChatScreen = ({ navigation, route }) => {
  const { matchId, userData, initialCallState, rtcMessage } = route.params;
  const [callState, setCallState] = useState(initialCallState);
  const {
    startCall,
    answerCall,
    endCall,
    localStream,
    remoteStream,
    switchCamera,
    toggleCamera,
    toggleMic,
    localMicOn,
    localWebcamOn,
    remoteWebcamOn,
  } = useVideoChatConnection({
    matchId,
    userData,
    setCallState,
    rtcMessage,
  });

  useEffect(() => {
    if (callState === 'OUTGOING_CALL') {
      startCall();
    }
    if (!callState) {
      endCall();
      navigation.goBack();
    }
  }, [callState, startCall, endCall, userData, navigation]);

  const onEndCall = () => {
    endCall();
    navigation.goBack();
  };

  return (
    <RenderVideoComponent
      callState={callState}
      userData={userData}
      onEndCall={onEndCall}
      onAnswerCall={answerCall}
      localStream={localStream}
      remoteStream={remoteStream}
      switchCamera={switchCamera}
      toggleCamera={toggleCamera}
      toggleMic={toggleMic}
      localMicOn={localMicOn}
      localWebcamOn={localWebcamOn}
      remoteWebcamOn={remoteWebcamOn}
    />
  );
};

const RenderVideoComponent = ({
  callState,
  userData,
  onEndCall,
  onAnswerCall,
  localStream,
  remoteStream,
  switchCamera,
  toggleCamera,
  toggleMic,
  localMicOn,
  localWebcamOn,
  remoteWebcamOn,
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
      return (
        <CallScreen
          userData={userData}
          onEndCall={onEndCall}
          localStream={localStream}
          remoteStream={remoteStream}
          switchCamera={switchCamera}
          toggleCamera={toggleCamera}
          toggleMic={toggleMic}
          localMicOn={localMicOn}
          localWebcamOn={localWebcamOn}
          remoteWebcamOn={remoteWebcamOn}
        />
      );
    default:
      return null;
  }
};

export default VideoChatScreen;
