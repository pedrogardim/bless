import React from 'react';
import {
  View,
  ImageBackground,
  Image,
  TouchableHighlight,
  Platform,
} from 'react-native';
import { useDispatch } from 'react-redux';
import { IconButton } from 'react-native-paper';
import { useSelector } from 'react-redux';
import { LinearGradient } from 'expo-linear-gradient';

import { removeReceivedLikesItem } from '@store/relationsSlice';

import { openPayWallModalModal } from '@store/appStatusSlice';
import { openNewMatchModal } from '@store/appStatusSlice';
import { saveRelation } from '@store/cardsSlice';
import { saveMatch } from '@store/matchesSlice';

import styles from './styles';
//@ts-ignore
import NoPhotoMale from '@assets/images/undraw_male_avatar.png';

type ReceivedLikeItemProps = {
  handleSelectUser: (id: string) => void;
  data: {
    _id: string;
    createdAt: Date;
    userData: {
      profileImage: string;
      name: string;
    };
  };
};
const ReceivedLikeItem = ({
  data,
  handleSelectUser,
}: ReceivedLikeItemProps) => {
  const { _id, userData } = data;
  const { appUser } = useSelector(state => state.appUser);
  const dispatch = useDispatch();

  const noPhoto = Image.resolveAssetSource(NoPhotoMale).uri;

  const cardImageSource = userData?.profileImage || noPhoto;

  const handleItemPress = () => {
    if (appUser.plan !== 'gold') {
      dispatch(openPayWallModalModal());
      return;
    }
    handleSelectUser(_id);
  };

  const handleLike = async () => {
    if (appUser.plan !== 'gold') {
      dispatch(openPayWallModalModal());
      return;
    }

    await dispatch(saveRelation(appUser._id, _id, 'like'));
    const matchId = await dispatch(saveMatch(appUser, { _id }));

    dispatch(
      openNewMatchModal({
        userData: {
          name: userData.name,
          profile: { images: [userData.profileImage] },
        },
        matchId: matchId,
      }),
    );
    dispatch(removeReceivedLikesItem(_id));
  };

  const handleDislike = async () => {
    if (appUser.plan !== 'gold') {
      dispatch(openPayWallModalModal());
      return;
    }
    await dispatch(saveRelation(appUser._id, _id, 'dislike'));
    dispatch(removeReceivedLikesItem(_id));
  };

  const blurRadius =
    appUser.plan === 'gold' ? 0 : Platform.OS === 'ios' ? 12 : 45;

  return (
    <View style={styles.card}>
      <TouchableHighlight style={styles.cardButton} onPress={handleItemPress}>
        <ImageBackground
          source={{ uri: cardImageSource }}
          style={styles.cardContent}
          imageStyle={styles.bgImage}
          blurRadius={blurRadius}
        >
          <LinearGradient
            colors={['transparent', '#000000CC']}
            locations={[0.6, 1]}
            style={styles.gradientOverlay}
          />
          <IconButton
            icon="close"
            iconColor="#e8315b"
            onPress={handleDislike}
          />
          <IconButton icon="heart" iconColor="#44d48c" onPress={handleLike} />
        </ImageBackground>
      </TouchableHighlight>
    </View>
  );
};

export default ReceivedLikeItem;
