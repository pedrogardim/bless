import React, { useEffect, useState } from 'react';
import { TwilioVideo } from 'react-native-twilio-video-webrtc';
import OutgoingCallScreen from './OutgoingCallScreen';
import IncomingCallScreen from './IncomingCallScreen';
import CallScreen from './CallScreen';
import useVideoChatConnection from '@hooks/useVideoChatConnection';

const VideoChatScreen = ({ navigation, route }) => {
  const { matchId, userData, initialCallState } = route.params;
  const [callState, setCallState] = useState(initialCallState);
  const {
    videoTracks,
    twilioVideo,
    onStartCall,
    onAnswerCall,
    onEndCall,
    onRoomDidConnect,
    onRoomDidDisconnect,
    onRoomDidFailToConnect,
    onParticipantAddedVideoTrack,
    onParticipantRemovedVideoTrack,
    onNetworkLevelChanged,
    onDominantSpeakerDidChange,
    onSwitchCamera,
    onDisableCamera,
    onMicMute,
    isLocalAudioEnabled,
    isLocalCamEnabled,
    isRemoteCamEnabled,
  } = useVideoChatConnection({
    matchId,
    userData,
    setCallState,
  });

  useEffect(() => {
    if (callState === 'OUTGOING_CALL') {
      onStartCall();
    }
    if (!callState) {
      onEndCall();
      navigation.goBack();
    }
  }, [callState, onStartCall, onEndCall, userData, navigation]);

  const onEndCallHandler = () => {
    onEndCall();
    navigation.goBack();
  };

  return (
    <>
      <TwilioVideo
        ref={twilioVideo}
        onRoomDidConnect={onRoomDidConnect}
        onRoomDidDisconnect={onRoomDidDisconnect}
        onRoomDidFailToConnect={onRoomDidFailToConnect}
        onParticipantAddedVideoTrack={onParticipantAddedVideoTrack}
        onParticipantRemovedVideoTrack={onParticipantRemovedVideoTrack}
        onNetworkQualityLevelsChanged={onNetworkLevelChanged}
        onDominantSpeakerDidChange={onDominantSpeakerDidChange}
      />

      {callState === 'INCOMING_CALL' && (
        <IncomingCallScreen
          userData={userData}
          onAnswerCall={onAnswerCall}
          onEndCall={onEndCallHandler}
        />
      )}

      {callState === 'OUTGOING_CALL' && (
        <OutgoingCallScreen userData={userData} onEndCall={onEndCallHandler} />
      )}

      {callState === 'VIDEO_CALL' && (
        <CallScreen
          userData={userData}
          videoTracks={videoTracks}
          onEndCall={onEndCallHandler}
          onSwitchCamera={onSwitchCamera}
          onDisableCamera={onDisableCamera}
          onMicMute={onMicMute}
          isLocalAudioEnabled={isLocalAudioEnabled}
          isLocalCamEnabled={isLocalCamEnabled}
          isRemoteCamEnabled={isRemoteCamEnabled}
        />
      )}
    </>
  );
};

export default VideoChatScreen;
