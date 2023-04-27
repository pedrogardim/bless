import React from 'react';
import { ImageBackground, Modal, Image, View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { useSelector, useDispatch } from 'react-redux';
import { closeNewMatchModal } from '@store/appStatusSlice';
import { useTranslation } from 'react-i18next';
import itsABless from '@assets/images/itsABless.png';
import NoPhotoMale from '@assets/images/undraw_male_avatar.png';
import NoPhotoFemale from '@assets/images/undraw_female_avatar.png';

import styles from './styles';

const NewMatchModal = ({ navigation }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userData, open, matchId } = useSelector(
    state => state.appStatus.newMatchModal,
  );

  const onSendMessagePress = () => {
    navigation.navigate('Chat', { matchId: matchId });
    dispatch(closeNewMatchModal());
  };

  const noPhoto =
    userData?.profile?.gender === 'male'
      ? Image.resolveAssetSource(NoPhotoMale).uri
      : Image.resolveAssetSource(NoPhotoFemale).uri;

  const pictureURL = userData?.profile?.images[0] || noPhoto;

  console.log('pictureURL', pictureURL);

  return (
    <Modal animationType="slide" visible={open}>
      <ImageBackground source={{ uri: pictureURL }} style={styles.container}>
        <View style={styles.gradientOverlay} />
        <Image source={itsABless} style={styles.itsABlessImage} />
        <Text variant="labelLarge" style={styles.connectedText}>
          {`${t('match.youAnd')} ${userData?.name} ${t(
            'match.areNowConnected',
          )}`}
        </Text>
        <Button
          mode="contained"
          onPress={onSendMessagePress}
          style={styles.sendMessageButton}
        >
          {t(
            `match.${
              !userData?.profile?.gender
                ? 'talkToHimHer'
                : userData?.profile?.gender === 'male'
                ? 'talkToHim'
                : 'talkToHer'
            }`,
          )}
        </Button>
        <Button
          onPress={() => dispatch(closeNewMatchModal())}
          textColor="white"
        >
          {t('match.keepSwiping')}
        </Button>
      </ImageBackground>
    </Modal>
  );
};

export default NewMatchModal;
