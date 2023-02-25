import React, { useEffect, useState } from 'react';
import OutgoingCallScreen from './OutgoingCallScreen';
import IncomingCallScreen from './IncomingCallScreen';
import CallScreen from './CallScreen';
// import useVideoChatConnection from './useVideoChatConnection';

const videoStates = ['INCOMING_CALL', 'OUTGOING_CALL', 'VIDEO_CALL'];

const VideoChatScreen = () =>
  // {
  // socket,
  // matchId,
  // userData,
  // callState,
  // setCallState,
  // }
  {
    const callState = 'OUTGOING_CALL';
    // const {
    //   startCall,
    //   answerCall,
    //   endCall,
    //   localStream,
    //   remoteStream,
    //   switchCamera,
    //   toggleCamera,
    //   toggleMic,
    // } = useVideoChatConnection({
    //   socket,
    //   matchId,
    //   setCallState,
    // });

    // useEffect(() => {
    //   if (callState === 'OUTGOING_CALL') {
    //     startCall();
    //   }
    // }, [callState, startCall]);

    // console.log('callState', callState);

    const checkIsVisible = () => videoStates.indexOf(callState) >= 0;
    return (
      <RenderVideoComponent
        callState={callState}
        userData={userData}
        onEndCall={endCall}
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
