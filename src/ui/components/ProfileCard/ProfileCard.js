import React from 'react';
import { View, TouchableHighlight, Image } from 'react-native';
import { Text } from 'react-native-paper';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { birthdayToYearAge } from '../../../utils';
// import { useTheme, useTranslations } from 'dopenative';
// import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import styles from './styles';

const ProfileCard = ({ user, onPress }) => {
  const {
    name,
    profile: { images, place, birthday },
  } = user;
  return (
    <TouchableHighlight style={styles.profileButtonContainer} onPress={onPress}>
      <View style={{ flex: 1 }}>
        <Image
          source={{ uri: images[0] || 'https://placehold.jp/50x50.png' }}
          resizeMode="cover"
          blurRadius={1}
          style={styles.profileButtonImg}
        />
        <View style={styles.profileButtonFrontLayer}>
          <View style={styles.profileButtonTextCont}>
            <Text
              style={[{ fontSize: 24 }, styles.profileButtonText]}
              variant="titleLarge"
            >
              {`${name}${birthday ? `, ${birthdayToYearAge(birthday)}` : ''}`}
            </Text>
            <Text style={[{ fontSize: 16 }, styles.profileButtonText]}>
              {place}
            </Text>
          </View>
          <Icon color="white" size={32} name="chevron-right" />
        </View>
      </View>
    </TouchableHighlight>
  );
};

export default ProfileCard;
