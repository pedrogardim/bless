import React from 'react';
import { ImageBackground, Modal, Image, View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import itsABless from '../../../../assets/itsABless.png';

import styles from './styles';

const NewMatchModal = ({ onSendMessage, onDismiss, user }) => {
  const { t } = useTranslation();
  const pictureURL = user?.photos[0];

  return (
    <Modal animationType="slide" visible={!!user}>
      <ImageBackground source={{ uri: pictureURL }} style={styles.container}>
        <View style={styles.gradientOverlay} />
        <Image source={itsABless} style={styles.itsABlessImage} />
        <Text variant="labelLarge" style={styles.connectedText}>
          {`${t('match.youAnd')} ${user?.name} ${t('match.areNowConnected')}`}
        </Text>
        <Button
          mode="contained"
          onPress={onSendMessage}
          style={styles.sendMessageButton}>
          {t(`match.${user?.gender === 'male' ? 'talkToHim' : 'talkToHer'}`)}
        </Button>
        <Button onPress={onDismiss} textColor="white">
          {t('match.keepSwiping')}
        </Button>
      </ImageBackground>
    </Modal>
  );
};

export default NewMatchModal;
