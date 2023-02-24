import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  mediaDevices,
  RTCPeerConnection,
  RTCView,
  RTCIceCandidate,
  RTCSessionDescription,
} from 'react-native-webrtc';

import { sendPushNotification } from '../../../../utils/notificationsUtils';

const useVideoChatConnection = ({ socket, matchId, setCallState }) => {
  const [localStream, setlocalStream] = useState(null);
  const [remoteStream, setRemoteStream] = useState(null);
  const [localMicOn, setlocalMicOn] = useState(true);
  const [localWebcamOn, setlocalWebcamOn] = useState(true);

  let remoteRTCMessage = useRef(null);

  console.log('>>>>> criando peerConnection');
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
      closeConnection();
    };
  }, [initConnectionVideo, closeConnection]);

  const initConnectionVideo = useCallback(() => {
    socket.on('newCall', data => {
      console.log('>>>>>>>> newCall');
      remoteRTCMessage.current = data.rtcMessage;
      setCallState('INCOMING_CALL');
    });

    socket.on('callAnswered', data => {
      console.log('>>>>>>>> recebido answerCall');
      remoteRTCMessage.current = data.rtcMessage;
      peerConnection.current.setRemoteDescription(
        new RTCSessionDescription(remoteRTCMessage.current),
      );
      setCallState('VIDEO_CALL');
    });

    socket.on('ICEcandidate', data => {
      console.log('>>>>>>>> Recebido ICEcandidate', data);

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
            console.log('SUCCESS', data);
          })
          .catch(err => {
            console.log('Error', err);
          });
      }
    });

    socket.on('endCall', async () => {
      console.log('>>>>>>>> recebido endCall');
      setCallState(null);
    });

    let isFront = true;

    mediaDevices.enumerateDevices().then(sourceInfos => {
      let videoSourceId;
      for (let i = 0; i < sourceInfos.length; i++) {
        const sourceInfo = sourceInfos[i];
        if (
          sourceInfo.kind == 'videoinput' &&
          sourceInfo.facing == (isFront ? 'user' : 'environment')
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
              minHeight: 300,
              minFrameRate: 30,
            },
            facingMode: isFront ? 'user' : 'environment',
            optional: videoSourceId ? [{ sourceId: videoSourceId }] : [],
          },
        })
        .then(stream => {
          // Got stream!

          setlocalStream(stream);

          // setup stream listening
          peerConnection.current.addStream(stream);
        })
        .catch(error => {
          // Log error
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
        console.log('End of candidates.');
      }
    };
  }, []);

  const closeConnection = useCallback(() => {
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
    console.log('>>>>>>>> emit newCall');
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
    console.log('>>>>>>>> emit answerCall');
    setCallState('VIDEO_CALL');
  };

  const endCall = async () => {
    // peerConnection.current.close();
    setlocalStream(null);
    console.log('>>>>>>>> emit endCall');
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
