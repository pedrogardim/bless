import React from 'react';
import { View, Text, ImageBackground, Dimensions } from 'react-native';

import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import styles from './styles';

import { LinearGradient } from 'expo-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const UserCard = ({ data }) => {
  const { name, birthday, place, faithDescription, photos, distance } = data;
  const { t } = useTranslation();

  const insets = useSafeAreaInsets();

  const distance_label =
    t('cards.distance_prefix') + distance + t('cards.distance_suffix');

  const cardHeight =
    Dimensions.get('window').height -
    (64 + 35 + 40 + 48 + insets.top + insets.bottom);

  //((buttons height + total margin) + Swiper total margin + header height + inset)

  return (
    <View style={[styles.card, { height: cardHeight }]}>
      <ImageBackground
        source={{ uri: photos[0] }}
        style={styles.news_image_style}>
        <LinearGradient
          colors={['transparent', 'transparent', 'rgba(0,0,0,0.5)']}
          style={styles.gradientOverlay}
        />
        <View style={styles.userDetailContainer}>
          <Text style={styles.name_style}>
            {name ? name : ' '}, {23}
            {/* birthday ? birthdayToYearAge(birthday) : ' ' */}
          </Text>
          <View style={styles.txtBox}>
            <Icon style={styles.icon} name="cross" size={20} color="white" />
            <Text style={styles.label}>{faithDescription || ''}</Text>
          </View>
          {distance && (
            <View style={styles.txtBox}>
              <Icon
                style={styles.icon}
                name="map-marker"
                size={20}
                color="white"
              />
              <Text style={styles.label}>
                {place}, {distance_label}
              </Text>
            </View>
          )}
        </View>
      </ImageBackground>
    </View>
  );
};

export default UserCard;
