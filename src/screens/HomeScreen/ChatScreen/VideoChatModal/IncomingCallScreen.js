import React from 'react';
import { View, ImageBackground } from 'react-native';
import { useTheme, Text, IconButton } from 'react-native-paper';
import { useTranslation } from 'react-i18next';

import styles from './styles';

const IncomingCallScreen = ({ userData, onEndCall, onAnswerCall }) => {
  const { t } = useTranslation();
  const { colors } = useTheme();

  const pictureURL = userData.profileImage;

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
          iconColor={colors.onBackground}
          containerColor={colors.primary}
          size={42}
          onPress={() => onEndCall()}
        />
        <IconButton
          icon="phone"
          mode="contained"
          iconColor={colors.onBackground}
          containerColor={colors.success}
          size={42}
          onPress={() => onAnswerCall()}
        />
      </View>
    </ImageBackground>
  );
};

export default IncomingCallScreen;
