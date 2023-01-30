import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableHighlight,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from 'react-native';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// import { useTheme, useTranslations } from 'dopenative';
// import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import styles from './styles';

const DUMMY_USER = {
  name: 'João Silva',
  photos: [
    'https://images.pexels.com/photos/103123/pexels-photo-103123.jpeg?auto=compress&cs=tinysrgb&w=1600',
  ],
  birthday: new Date('2001-06-26'),
  place: 'Valencia',
};

const ProfileCard = ({ user, onPress }) => {
  return (
    <TouchableHighlight style={styles.profileButtonContainer} onPress={onPress}>
      <View style={{ flex: 1 }}>
        <Image
          source={{ uri: DUMMY_USER.photos[0] }}
          resizeMode="cover"
          blurRadius={1}
          style={styles.profileButtonImg}
        />
        <View style={styles.profileButtonFrontLayer}>
          <View style={styles.profileButtonTextCont}>
            <Text style={[{ fontSize: 24 }, styles.profileButtonText]}>
              {DUMMY_USER.name}, {24}
            </Text>
            <Text style={[{ fontSize: 16 }, styles.profileButtonText]}>
              {DUMMY_USER.place}
            </Text>
          </View>
          <Icon color="white" size={32} name="chevron-right" />
        </View>
      </View>
    </TouchableHighlight>
  );
};

export default ProfileCard;
