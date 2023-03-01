import { useRef, useContext, useState, useEffect, useCallback } from 'react';
import { Alert, PermissionsAndroid, Platform } from 'react-native';
import { SocketContext } from '../context/socket';
import { httpRequest } from '../utils/http';

// import { sendPushNotification } from '../utils/notificationsUtils';

const useVideoChatConnection = ({ matchId, userData, setCallState }) => {
  const socket = useContext(SocketContext);
  const [isLocalAudioEnabled, setIsLocalAudioEnabled] = useState(true);
  const [isLocalCamEnabled, setIsLocalCamEnabled] = useState(true);
  const [isRemoteCamEnabled, setIsRemoteCamEnabled] = useState(true);
  const [videoTracks, setVideoTracks] = useState(new Map());

  const twilioVideo = useRef(null);

  useEffect(() => {
    initConnectionVideo();
    return () => {
      closeConnectionVideo();
    };
  }, [initConnectionVideo, closeConnectionVideo]);

  const initConnectionVideo = useCallback(() => {
    socket.on('callAnswered', () => {
      // console.log(userData.name.padStart(20, ' '), '>>> callAnswered');
      setCallState('VIDEO_CALL');
    });

    socket.on('endCall', async () => {
      // console.log(userData.name.padStart(20, ' '), '>>> recebido endCall');
      twilioVideo.current?.disconnect();
      setCallState(null);
    });

    socket.on('setRemoteCam', remoteCamState => {
      console.log(
        userData.name.padStart(20, ' '),
        '>>> setRemoteCam',
        remoteCamState,
      );
      setIsRemoteCamEnabled(remoteCamState);
    });
  }, []);

  const closeConnectionVideo = useCallback(() => {
    // console.log(userData.name.padStart(20, ' '), '>>> closeConnectionVideo');
    twilioVideo.current?.disconnect();
    socket.off('callAnswered');
    socket.off('endCall');
    socket.off('setRemoteCam');
  }, []);

  const startTwilio = async () => {
    if (Platform.OS === 'android') {
      await _requestAudioPermission();
      await _requestCameraPermission();
    }
    const token = await fetchToken();
    if (!token) {
      return;
    }
    twilioVideo.current.connect({
      accessToken: token,
      enableNetworkQualityReporting: true,
      dominantSpeakerEnabled: true,
    });
  };

  const onStartCall = () => {
    // console.log(userData.name.padStart(20, ' '), '>>> onStartCall');
    startTwilio();
    socket.emit('newCall', { roomId: matchId });
    setCallState('OUTGOING_CALL');
  };

  const onAnswerCall = async () => {
    // console.log(userData.name.padStart(20, ' '), '>>> onAnswerCall');
    startTwilio();
    socket.emit('answerCall', { roomId: matchId });
    setCallState('VIDEO_CALL');
  };

  const onEndCall = async () => {
    twilioVideo.current?.disconnect();
    socket.emit('endCall', { roomId: matchId });
    // setCallState(null);
  };

  const fetchToken = async () => {
    try {
      const response = await httpRequest(
        `auth/joinVideoRoom/${matchId}/${userData.name}`,
      );
      return response.data;
    } catch (error) {
      console.log('error fetching token', error);
      return null;
    }
  };

  const onMicMute = () => {
    twilioVideo.current
      .setLocalAudioEnabled(!isLocalAudioEnabled)
      .then(isEnabled => setIsLocalAudioEnabled(isEnabled));
  };

  const onDisableCamera = () => {
    twilioVideo.current
      .setLocalVideoEnabled(!isLocalCamEnabled)
      .then(isEnabled => {
        socket.emit('setRemoteCam', {
          roomId: matchId,
          remoteCamState: isEnabled,
        });
        setIsLocalCamEnabled(isEnabled);
      });
  };

  const onSwitchCamera = () => {
    twilioVideo.current.flipCamera();
  };

  const onRoomDidConnect = () => {
    // console.log(userData.name.padStart(20, ' '), '>>> onRoomDidConnect');
  };

  const onRoomDidDisconnect = ({ error }) => {
    console.log(
      userData.name.padStart(20, ' '),
      '>>> onRoomDidDisconnect error',
      error,
    );
    setCallState(null);
  };

  const onRoomDidFailToConnect = error => {
    console.log(
      userData.name.padStart(20, ' '),
      '>>> onRoomDidFailToConnect error',
      error,
    );
    setCallState(null);
  };

  const onParticipantAddedVideoTrack = ({ participant, track }) => {
    // console.log('onParticipantAddedVideoTrack: ', participant, track);
    setVideoTracks(
      new Map([
        ...videoTracks,
        [
          track.trackSid,
          { participantSid: participant.sid, videoTrackSid: track.trackSid },
        ],
      ]),
    );
  };

  const onParticipantRemovedVideoTrack = ({ participant, track }) => {
    // console.log('onParticipantRemovedVideoTrack: ', participant, track);
    const vTracks = new Map(videoTracks);
    vTracks.delete(track.trackSid);
    setVideoTracks(vTracks);
  };

  const onNetworkLevelChanged = ({ participant, isLocalUser, quality }) => {
    console.log(
      'Participant',
      participant,
      'isLocalUser',
      isLocalUser,
      'quality',
      quality,
    );
  };

  const onDominantSpeakerDidChange = ({ roomName, roomSid, participant }) => {
    console.log(
      'onDominantSpeakerDidChange',
      `roomName: ${roomName}`,
      `roomSid: ${roomSid}`,
      'participant:',
      participant,
    );
  };

  const _requestAudioPermission = () => {
    return PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
      {
        title: 'Need permission to access microphone',
        message:
          'To run this demo we need permission to access your microphone',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      },
    );
  };

  const _requestCameraPermission = () => {
    return PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.CAMERA, {
      title: 'Need permission to access camera',
      message: 'To run this demo we need permission to access your camera',
      buttonNegative: 'Cancel',
      buttonPositive: 'OK',
    });
  };

  return {
    videoTracks,
    twilioVideo,
    onStartCall,
    onAnswerCall,
    onEndCall,
    onMicMute,
    onSwitchCamera,
    onDisableCamera,
    onRoomDidConnect,
    onRoomDidDisconnect,
    onRoomDidFailToConnect,
    onParticipantAddedVideoTrack,
    onParticipantRemovedVideoTrack,
    onNetworkLevelChanged,
    onDominantSpeakerDidChange,
    isLocalAudioEnabled,
    isLocalCamEnabled,
    isRemoteCamEnabled,
  };
};

export default useVideoChatConnection;
