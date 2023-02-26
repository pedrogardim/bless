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
  } = useVideoChatConnection({
    matchId,
    userData,
    setCallState,
    rtcMessage,
  });

  useEffect(() => {
    if (callState === 'OUTGOING_CALL') {
      console.log('>>> startCall por useEffect callState OUT', userData.name);
      startCall();
    }
    if (!callState) {
      console.log('>>> endCall por useEffect callState null', userData.name);
      endCall();
      navigation.goBack();
    }
  }, [callState, startCall, endCall, userData, navigation]);

  console.log('callState', userData.name, callState);
  console.log('localStream', userData.name, localStream);
  console.log('remoteStream', userData.name, remoteStream);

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
        />
      );
    default:
      return null;
  }
};

export default VideoChatScreen;
