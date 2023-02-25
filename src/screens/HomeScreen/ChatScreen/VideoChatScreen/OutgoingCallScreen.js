import React from 'react';
import { View, ImageBackground } from 'react-native';
import { useTheme, Text, IconButton } from 'react-native-paper';
import { useTranslation } from 'react-i18next';

import styles from './styles';

const OutgoingCallScreen = ({ navigation, userData, onEndCall }) => {
  const { t } = useTranslation();
  const { colors } = useTheme();

  console.log('outgoing render');

  // const pictureURL = userData.profileImage;
  const pictureURL = '';

  return (
    <View source={{ uri: pictureURL }} style={styles.container}>
      <View style={styles.gradientOverlay} />
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>{t('chat.startingVideoChat')}</Text>
        {/* <Text style={styles.receiverName}>{userData.name}</Text> */}
      </View>
      <IconButton
        icon="phone-hangup"
        mode="contained"
        iconColor={colors.background}
        containerColor={colors.primary}
        size={42}
        // onPress={() => onEndCall()}
        onPress={() => navigation.goBack()}
      />
    </View>
  );
};

export default OutgoingCallScreen;
