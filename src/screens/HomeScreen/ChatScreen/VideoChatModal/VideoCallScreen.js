import React from 'react';
import { View, ImageBackground } from 'react-native';
import { useTheme, Text, IconButton } from 'react-native-paper';
import { RTCView } from 'react-native-webrtc';
import { useTranslation } from 'react-i18next';

import styles from './styles';

const VideoCallScreen = ({
  userData,
  onEndCall,
  onAnswerCall,
  localStream,
  remoteStream,
  switchCamera,
  toggleCamera,
  toggleMic,
}) => {
  const { colors } = useTheme();

  const pictureURL = userData.profileImage;

  console.log('localStream', userData.name, localStream);
  console.log('remoteStream', userData.name, remoteStream);
  return (
    <View style={styles.container}>
      {remoteStream && (
        <RTCView
          objectFit={'cover'}
          style={styles.remoteStreamContainer}
          streamURL={remoteStream.toURL()}
        />
      )}
      {localStream && (
        <RTCView
          objectFit={'cover'}
          style={styles.localStreamContainer}
          streamURL={localStream.toURL()}
        />
      )}
      <View style={styles.videoCallButtonsContainer}>
        <IconButton
          icon="phone-hangup"
          mode="contained"
          iconColor={colors.background}
          containerColor={colors.primary}
          size={36}
          onPress={() => onEndCall()}
        />
        <IconButton
          icon="microphone"
          iconColor={colors.background}
          size={36}
          onPress={() => {
            toggleMic();
          }}
        />
        <IconButton
          icon="video"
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
