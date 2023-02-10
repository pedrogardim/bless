import React from 'react';
import { View, TouchableHighlight, Image } from 'react-native';
import { Text } from 'react-native-paper';
//@ts-ignore
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { birthdayToYearAge } from '../../../utils';
import styles from './styles';

interface ProfileCardProps {
  user: {
    name: string;
    profile: {
      images: string[];
      place: string;
      birthday: Date;
    };
  };
  onPress: () => void;
}

const ProfileCard = ({ user, onPress }: ProfileCardProps) => {
  const {
    name,
    profile: { images, place, birthday },
  } = user;
  return (
    <TouchableHighlight style={styles.profileButtonContainer} onPress={onPress}>
      <View style={styles.profileButtonContent}>
        <Image
          source={{ uri: images[0] || 'https://placehold.jp/50x50.png' }}
          resizeMode="cover"
          blurRadius={1}
          style={styles.profileButtonImg}
        />
        <View style={styles.profileButtonFrontLayer}>
          <View style={styles.profileButtonTextCont}>
            <Text style={styles.title} variant="titleLarge">
              {`${name}${birthday ? `, ${birthdayToYearAge(birthday)}` : ''}`}
            </Text>
            <Text style={styles.subtitle}>{place}</Text>
          </View>
          <Icon color="white" size={32} name="chevron-right" />
        </View>
      </View>
    </TouchableHighlight>
  );
};

export default ProfileCard;
