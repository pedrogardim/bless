import { useRef, useContext, useState, useEffect, useCallback } from 'react';
import {
  mediaDevices,
  RTCPeerConnection,
  RTCIceCandidate,
  RTCSessionDescription,
} from 'react-native-webrtc';
import { SocketContext } from '../context/socket';

// import { sendPushNotification } from '../utils/notificationsUtils';

const useVideoChatConnection = ({
  matchId,
  userData,
  setCallState,
  rtcMessage,
}) => {
  const socket = useContext(SocketContext);
  const [localStream, setLocalStream] = useState(null);
  const [remoteStream, setRemoteStream] = useState(null);
  const [localMicOn, setLocalMicOn] = useState(true);
  const [localWebcamOn, setLocalWebcamOn] = useState(true);
  const [remoteWebcamOn, setRemoteWebcamOn] = useState(true);

  let remoteRTCMessage = useRef(null);

  if (rtcMessage) {
    // se hook é chamado com rtcMessage, é por que vem de um navigation INCOMING_CALL
    remoteRTCMessage.current = rtcMessage;
  }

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
    // socket.on('newCall', data => {
    //   console.log(userData.name.padStart(20,' '),'>>> newCall no video');
    //   remoteRTCMessage.current = data.rtcMessage;
    //   setCallState('INCOMING_CALL');
    // });

    socket.on('callAnswered', data => {
      remoteRTCMessage.current = data.rtcMessage;
      peerConnection.current.setRemoteDescription(
        new RTCSessionDescription(remoteRTCMessage.current),
      );
      setCallState('VIDEO_CALL');
    });

    socket.on('ICEcandidate', data => {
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
            // console.log('>>> SUCCESS');
          })
          .catch(err => {
            console.log(userData.name.padStart(20, ' '), '----- Error', err);
          });
      }
    });

    socket.on('endCall', async () => {
      console.log(userData.name.padStart(20, ' '), '>>> recebido endCall');
      peerConnection.current.close();
      setCallState(null);
    });

    socket.on('setRemoteCam', remoteWebcamState => {
      setRemoteWebcamOn(remoteWebcamState);
    });

    socket.emit('setRemoteCam', { matchId, localWebcamOn });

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
          console.log('----- GetMediaError');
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
        // console.log('>>> End of candidates.');
      }
    };
  }, []);

  const closeConnectionVideo = useCallback(() => {
    peerConnection.current.close();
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
    setCallState('VIDEO_CALL');
  };

  const endCall = async () => {
    socket.emit('endCall', matchId);
    setCallState(null);
  };

  const switchCamera = () => {
    localStream.getVideoTracks().forEach(track => {
      track._switchCamera();
    });
  };

  const toggleCamera = () => {
    socket.emit('setRemoteCam', {
      roomId: matchId,
      remoteWebcamState: !localWebcamOn,
    });
    setLocalWebcamOn(!localWebcamOn);
    localStream.getVideoTracks().forEach(track => {
      localWebcamOn ? (track.enabled = false) : (track.enabled = true);
    });
  };

  const toggleMic = () => {
    localMicOn ? setLocalMicOn(false) : setLocalMicOn(true);
    localStream.getAudioTracks().forEach(track => {
      localMicOn ? (track.enabled = false) : (track.enabled = true);
    });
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
    localMicOn,
    localWebcamOn,
    remoteWebcamOn,
  };
};

export default useVideoChatConnection;
