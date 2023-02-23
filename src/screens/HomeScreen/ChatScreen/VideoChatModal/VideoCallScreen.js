import React from 'react';
import { View, ImageBackground } from 'react-native';
import { useTheme, Text, IconButton } from 'react-native-paper';
import { useTranslation } from 'react-i18next';

import styles from './styles';

const VideoCallScreen = ({ userData, onEndCall, onAnswerCall }) => {
  const { t } = useTranslation();
  const { colors } = useTheme();

  const pictureURL = userData.profileImage;

  return (
    <View style={styles.container}>
      <ImageBackground source={{ uri: pictureURL }} style={styles.container} />
      <View style={styles.myVideoContainer} />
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
          onPress={() => {}}
        />
        <IconButton
          icon="video"
          iconColor={colors.background}
          size={36}
          onPress={() => {}}
        />
        <IconButton
          icon="camera-flip-outline"
          iconColor={colors.background}
          size={36}
          onPress={() => {}}
        />
      </View>
    </View>
  );
};

export default VideoCallScreen;
