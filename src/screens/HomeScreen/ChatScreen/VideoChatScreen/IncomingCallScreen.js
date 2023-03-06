import React, { useRef } from 'react';
import { View, ImageBackground } from 'react-native';
import { useTheme, Text, IconButton } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { Audio } from 'expo-av';
import incomingCallSound from '../../../../../assets/sounds/incoming-call.mp3';

import styles from './styles';

const IncomingCallScreen = ({ userData, onEndCall, onAnswerCall }) => {
  const { t } = useTranslation();
  const { colors } = useTheme();

  let soundPlay = useRef();

  const pictureURL = userData.profileImage;

  async function playSound() {
    const { sound } = await Audio.Sound.createAsync(incomingCallSound);
    soundPlay.current = sound;
    await soundPlay.current.playAsync();
  }

  playSound();

  React.useEffect(() => {
    return () => {
      soundPlay.current?.unloadAsync();
    };
  }, []);

  return (
    <ImageBackground source={{ uri: pictureURL }} style={styles.container}>
      <View style={styles.gradientOverlay} />
      <View style={styles.headerContainer}>
        <Text style={styles.receiverName}>{userData.name}</Text>
        <Text style={styles.headerText}>{t('chat.wantsToStartVideoChat')}</Text>
      </View>
      <View style={styles.buttonsContainer}>
        <IconButton
          icon="phone-hangup"
          mode="contained"
          iconColor={colors.background}
          containerColor={colors.primary}
          size={45}
          onPress={() => onEndCall()}
        />
        <IconButton
          icon="phone"
          mode="contained"
          iconColor={colors.background}
          containerColor={colors.success}
          size={45}
          onPress={() => onAnswerCall()}
        />
      </View>
    </ImageBackground>
  );
};

export default IncomingCallScreen;
