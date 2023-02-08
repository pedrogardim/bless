import React from 'react';
import { ImageBackground, Modal, Image, View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import itsABless from '../../../../assets/itsABless.png';

import styles from './styles';

const NewMatchModal = ({ onClickSendMessage, onClose, user, isVisible }) => {
  const { t } = useTranslation();
  const pictureURL = user?.profile.images[0];

  return (
    <Modal animationType="slide" visible={isVisible}>
      <ImageBackground source={{ uri: pictureURL }} style={styles.container}>
        <View style={styles.gradientOverlay} />
        <Image source={itsABless} style={styles.itsABlessImage} />
        <Text variant="labelLarge" style={styles.connectedText}>
          {`${t('match.youAnd')} ${user?.name} ${t('match.areNowConnected')}`}
        </Text>
        <Button
          mode="contained"
          onPress={onClickSendMessage}
          style={styles.sendMessageButton}
        >
          {t(
            `match.${
              user?.profile?.gender === 'male' ? 'talkToHim' : 'talkToHer'
            }`,
          )}
        </Button>
        <Button onPress={onClose} textColor="white">
          {t('match.keepSwiping')}
        </Button>
      </ImageBackground>
    </Modal>
  );
};

export default NewMatchModal;
