import { useRef, useState, useEffect, useCallback } from 'react';
import {
  mediaDevices,
  RTCPeerConnection,
  RTCIceCandidate,
  RTCSessionDescription,
} from 'react-native-webrtc';

import io from 'socket.io-client';
import config from '../config';
const socket = io(config.socketUrl);

// import { sendPushNotification } from '../utils/notificationsUtils';

const useVideoChatConnection = ({
  matchId,
  userData,
  setCallState,
  rtcMessage,
}) => {
  const [localStream, setLocalStream] = useState(null);
  const [remoteStream, setRemoteStream] = useState(null);
  const [localMicOn, setlocalMicOn] = useState(true);
  const [localWebcamOn, setlocalWebcamOn] = useState(true);

  let remoteRTCMessage = useRef(null);

  if (rtcMessage) {
    console.log('>>> rtcMessage', userData.name);
    // se hook é chamado com rtcMessage, é por que vem de um navigation INCOMING_CALL
    remoteRTCMessage.current = rtcMessage;
  }

  console.log('>>>>> criando peerConnection', userData.name);
  const peerConnection = useRef(
    new RTCPeerConnection({
      iceServers: [
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:stun1.l.google.com:19302' },
        { urls: 'stun:stun2.l.google.com:19302' },
      ],
    }),
  );

  useEffect(() => {
    initConnectionVideo();
    return () => {
      closeConnectionVideo();
    };
  }, [initConnectionVideo, closeConnectionVideo]);

  const initConnectionVideo = useCallback(() => {
    console.log('====== initConnectionVideo', userData.name);

    socket.on('newCall', data => {
      console.log('>>> newCall no video', userData.name);
      remoteRTCMessage.current = data.rtcMessage;
      setCallState('INCOMING_CALL');
    });

    socket.on('callAnswered', data => {
      console.log('>>> recebido answerCall', userData.name);
      remoteRTCMessage.current = data.rtcMessage;
      peerConnection.current.setRemoteDescription(
        new RTCSessionDescription(remoteRTCMessage.current),
      );
      setCallState('VIDEO_CALL');
    });

    socket.on('ICEcandidate', data => {
      console.log('>>> Recebido ICEcandidate', userData.name, data);

      let message = data.rtcMessage;

      if (peerConnection.current) {
        peerConnection?.current
          .addIceCandidate(
            new RTCIceCandidate({
              candidate: message.candidate,
              sdpMid: message.id,
              sdpMLineIndex: message.label,
            }),
          )
          .then(data => {
            console.log('SUCCESS', userData.name, data);
          })
          .catch(err => {
            console.log('====== Error', userData.name, err);
          });
      }
    });

    socket.on('endCall', async () => {
      console.log('>>> recebido endCall', userData.name);
      disableLocalStream();
      setCallState(null);
    });

    let isFront = true;

    mediaDevices.enumerateDevices().then(sourceInfos => {
      let videoSourceId;
      for (let i = 0; i < sourceInfos.length; i++) {
        const sourceInfo = sourceInfos[i];
        if (
          sourceInfo.kind === 'videoinput' &&
          sourceInfo.facing === (isFront ? 'user' : 'environment')
        ) {
          videoSourceId = sourceInfo.deviceId;
        }
      }

      mediaDevices
        .getUserMedia({
          audio: true,
          video: {
            mandatory: {
              minWidth: 500, // Provide your own width, height and frame rate here
              minHeight: 500,
              minFrameRate: 30,
            },
            facingMode: isFront ? 'user' : 'environment',
            optional: videoSourceId ? [{ sourceId: videoSourceId }] : [],
          },
        })
        .then(stream => {
          // Got stream!
          setLocalStream(stream);

          // setup stream listening
          peerConnection.current.addStream(stream);
        })
        .catch(error => {
          // Log error
          console.log('====== GetMediaError', userData.name);
        });
    });

    peerConnection.current.onaddstream = event => {
      setRemoteStream(event.stream);
    };

    // Setup ice handling
    peerConnection.current.onicecandidate = event => {
      if (event.candidate) {
        sendICEcandidate({
          roomId: matchId,
          rtcMessage: {
            label: event.candidate.sdpMLineIndex,
            id: event.candidate.sdpMid,
            candidate: event.candidate.candidate,
          },
        });
      } else {
        console.log('====== End of candidates.', userData.name);
      }
    };
  }, []);

  const closeConnectionVideo = useCallback(() => {
    console.log('====== closeConnectionVideo', userData.name);
    peerConnection.current.removeStream(localStream);
    peerConnection.current.removeStream(remoteStream);
    setLocalStream(null);
    setRemoteStream(null);
    socket.off('newCall');
    socket.off('answerCall');
    socket.off('endCall');
  }, []);

  const sendICEcandidate = data => {
    socket.emit('ICEcandidate', data);
  };

  const startCall = async () => {
    const sessionDescription = await peerConnection.current.createOffer();
    await peerConnection.current.setLocalDescription(sessionDescription);
    socket.emit('newCall', { roomId: matchId, rtcMessage: sessionDescription });
    console.log('>>>>>>>> emit newCall', userData.name);
    setCallState('OUTGOING_CALL');
  };

  const answerCall = async () => {
    peerConnection.current.setRemoteDescription(
      new RTCSessionDescription(remoteRTCMessage.current),
    );
    const sessionDescription = await peerConnection.current.createAnswer();
    await peerConnection.current.setLocalDescription(sessionDescription);
    socket.emit('answerCall', {
      roomId: matchId,
      rtcMessage: sessionDescription,
    });
    console.log('>>>>>>>> emit answerCall', userData.name);
    setCallState('VIDEO_CALL');
  };

  const endCall = async () => {
    console.log('>>>>>>>> emit endCall', userData.name);
    disableLocalStream();
    socket.emit('endCall', matchId);
    setCallState(null);
  };

  const switchCamera = () => {
    localStream.getVideoTracks().forEach(track => {
      track._switchCamera();
    });
  };

  const toggleCamera = () => {
    localWebcamOn ? setlocalWebcamOn(false) : setlocalWebcamOn(true);
    localStream.getVideoTracks().forEach(track => {
      localWebcamOn ? (track.enabled = false) : (track.enabled = true);
    });
  };

  const toggleMic = () => {
    localMicOn ? setlocalMicOn(false) : setlocalMicOn(true);
    localStream.getAudioTracks().forEach(track => {
      localMicOn ? (track.enabled = false) : (track.enabled = true);
    });
  };

  const disableLocalStream = () => {
    try {
      localStream.getVideoTracks().forEach(track => track.stop());
      localStream.getAudioTracks().forEach(track => track.stop);
    } catch (err) {
      console.log('>>>>>> disableLocalStream err', userData.name, err);
    }
  };

  return {
    startCall,
    answerCall,
    endCall,
    switchCamera,
    toggleCamera,
    toggleMic,
    localStream,
    remoteStream,
  };
};

export default useVideoChatConnection;
