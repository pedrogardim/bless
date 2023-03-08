import React, { useLayoutEffect } from 'react';
import { View, ImageBackground } from 'react-native';
import { useTheme, Text, IconButton } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { Audio } from 'expo-av';
import outgoingCallSound from '../../../../../assets/sounds/outgoing-call.mp3';

import styles from './styles';

const OutgoingCallScreen = ({ userData, onEndCall }) => {
  const { t } = useTranslation();
  const { colors } = useTheme();

  const pictureURL = userData.profileImage;

  useLayoutEffect(() => {
    let playbackObject;

    const playSound = async () => {
      const { sound } = await Audio.Sound.createAsync(outgoingCallSound, {
        isLooping: true,
      });
      playbackObject = sound;
      await sound.playAsync();
    };

    playSound();

    return () => {
      playbackObject?.unloadAsync();
    };
  }, []);

  return (
    <ImageBackground source={{ uri: pictureURL }} style={styles.container}>
      <View style={styles.gradientOverlay} />
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>{t('chat.startingVideoChat')}</Text>
        <Text style={styles.receiverName}>{userData.name}</Text>
      </View>
      <IconButton
        icon="phone-hangup"
        mode="contained"
        iconColor={colors.background}
        containerColor={colors.primary}
        size={45}
        onPress={() => onEndCall()}
      />
    </ImageBackground>
  );
};

export default OutgoingCallScreen;
