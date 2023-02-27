import React from 'react';
import { View, ImageBackground } from 'react-native';
import { useTheme, IconButton } from 'react-native-paper';
import { RTCView } from 'react-native-webrtc';

import styles from './styles';

const VideoCallScreen = ({
  userData,
  onEndCall,
  localStream,
  remoteStream,
  switchCamera,
  toggleCamera,
  toggleMic,
  localMicOn,
  localWebcamOn,
  remoteWebcamOn,
}) => {
  const { colors } = useTheme();

  const pictureURL = userData.profileImage;
  return (
    <View style={styles.container}>
      {remoteStream && remoteWebcamOn ? (
        <RTCView
          objectFit={'cover'}
          style={styles.remoteStreamContainer}
          streamURL={remoteStream.toURL()}
        />
      ) : (
        <ImageBackground
          source={{ uri: pictureURL }}
          resizeMode="cover"
          style={styles.remoteThumbContainer}
          imageStyle={styles.remoteThumb}
        />
      )}
      {localStream && localWebcamOn ? (
        <RTCView
          objectFit={'cover'}
          style={styles.localStreamContainer}
          streamURL={localStream.toURL()}
        />
      ) : null}
      <View style={styles.videoCallButtonsContainer}>
        <View style={styles.videoCallButtonsBackground} />
        <IconButton
          icon="phone-hangup"
          mode="contained"
          iconColor={colors.background}
          containerColor={colors.primary}
          size={36}
          onPress={() => onEndCall()}
        />
        <IconButton
          icon={localMicOn ? 'microphone' : 'microphone-off'}
          iconColor={colors.background}
          size={36}
          onPress={() => {
            toggleMic();
          }}
        />
        <IconButton
          icon={localWebcamOn ? 'video' : 'video-off'}
          iconColor={colors.background}
          size={36}
          onPress={() => {
            toggleCamera();
          }}
        />
        <IconButton
          icon="camera-flip-outline"
          iconColor={colors.background}
          size={36}
          onPress={() => {
            switchCamera();
          }}
        />
      </View>
    </View>
  );
};

export default VideoCallScreen;
