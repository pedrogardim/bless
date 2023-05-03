import React from 'react';
import { View, ImageBackground, Image, TouchableHighlight } from 'react-native';
import { useDispatch } from 'react-redux';
import { IconButton } from 'react-native-paper';
import { useSelector } from 'react-redux';
import { LinearGradient } from 'expo-linear-gradient';
import { useTranslation } from 'react-i18next';

import { getRelationBack } from '@store/cardsSlice';
import {
  switchRelationType,
  removeSwipeHistoryItem,
} from '@store/relationsSlice';
import { openNewMatchModal } from '@store/appStatusSlice';
import { saveMatch } from '@store/matchesSlice';
import { openPayWallModalModal } from '@store/appStatusSlice';

import { sendPushNotification } from '@utils/notificationsUtils';

import styles from './styles';
//@ts-ignore
import NoPhotoMale from '@assets/images/undraw_male_avatar.png';

type SwipeHistoryItemProps = {
  handleSelectUser: (id: string) => void;
  data: {
    createdAt: Date;
    type: string;
    userData: {
      _id: string;
      profileImage: string;
      name: string;
    };
  };
};
const SwipeHistoryItem = ({
  data,
  handleSelectUser,
}: SwipeHistoryItemProps) => {
  const { t } = useTranslation();
  const { userData, type } = data;
  const { appUser } = useSelector(state => state.appUser);
  const { isSaving } = useSelector(state => state.relations);
  const dispatch = useDispatch();

  const noPhoto = Image.resolveAssetSource(NoPhotoMale).uri;

  const cardImageSource = userData?.profileImage || noPhoto;

  const handleItemPress = () => {
    handleSelectUser(userData._id);
  };

  const changeRelationType = async (newType: string) => {
    if (appUser.plan !== 'gold') {
      dispatch(openPayWallModalModal());
      return;
    }
    if (type === newType || isSaving) {
      return;
    }
    await dispatch(
      switchRelationType({
        relationId: appUser._id,
        userId: userData._id,
        newType,
      }),
    );

    if (newType === 'like') {
      sendPushNotification({
        receiverId: userData._id,
        title: appUser.name,
        text: t('notification.liked'),
        data: {
          type: 'likeReceived',
          conversationId: null,
          userData: appUser,
        },
      });

      const relationBack = await dispatch(
        getRelationBack(userData._id, appUser._id),
      );

      if (relationBack === 'like') {
        const matchId = await dispatch(saveMatch(appUser, userData));
        dispatch(removeSwipeHistoryItem(userData._id));
        dispatch(
          openNewMatchModal({
            userData: { ...userData, profile: { images: [cardImageSource] } },
            matchId: matchId,
          }),
        );
      }
    }
  };

  return (
    <View style={styles.card}>
      <TouchableHighlight style={styles.cardButton} onPress={handleItemPress}>
        <ImageBackground
          source={{ uri: cardImageSource }}
          style={{
            ...styles.cardContent,
          }}
          // eslint-disable-next-line react-native/no-inline-styles
          imageStyle={{
            ...styles.bgImage,
            opacity: type === 'like' ? 1 : 0.5,
          }}
        >
          <LinearGradient
            colors={['transparent', '#000000CC']}
            locations={[0.6, 1]}
            style={styles.gradientOverlay}
          />
          <IconButton
            icon="close"
            iconColor={type === 'like' ? '#e8315b' : 'lightgray'}
            onPress={() => changeRelationType('dislike')}
          />
          <IconButton
            icon="heart"
            iconColor={type === 'dislike' ? '#44d48c' : 'lightgray'}
            onPress={() => changeRelationType('like')}
          />
        </ImageBackground>
      </TouchableHighlight>
    </View>
  );
};

export default SwipeHistoryItem;
