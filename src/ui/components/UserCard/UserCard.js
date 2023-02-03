import React from 'react';
import { View, Text, ImageBackground, Dimensions } from 'react-native';

import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import styles from './styles';

import { LinearGradient } from 'expo-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import NoPhoto from '../../../../assets/no-photo.jpg';

const UserCard = ({ data }) => {
  const { name, profile, distance_in_meters } = data;
  const { t } = useTranslation();

  const insets = useSafeAreaInsets();

  const distance_label =
    distance_in_meters > 0
      ? t('cards.distance_prefix') +
        parseInt(distance_in_meters / 1000, 10) +
        t('cards.distance_suffix')
      : '';

  const cardHeight =
    Dimensions.get('window').height -
    (64 + 35 + 40 + 48 + insets.top + insets.bottom);

  //((buttons height + total margin) + Swiper total margin + header height + inset)

  let cardImageSorce;

  if (profile?.images?.length > 0) {
    cardImageSorce = { uri: profile.images[0] };
  } else {
    cardImageSorce = { NoPhoto };
  }

  return (
    <View style={[styles.card, { height: cardHeight }]}>
      <ImageBackground source={cardImageSorce} style={styles.news_image_style}>
        <LinearGradient
          colors={['transparent', 'transparent', 'rgba(0,0,0,0.5)']}
          style={styles.gradientOverlay}
        />
        <View style={styles.userDetailContainer}>
          <Text style={styles.name_style}>
            {name ? name : ' '}, {23}
            {/* birthday ? birthdayToYearAge(birthday) : ' ' */}
          </Text>
          {profile?.faithDescription && (
            <View style={styles.txtBox}>
              <Icon style={styles.icon} name="cross" size={20} color="white" />
              <Text style={styles.label}>
                {profile?.faithDescription || ''}
              </Text>
            </View>
          )}
          <Text style={styles.label}>{distance_label}</Text>
          {(profile?.place || distance_in_meters > 0) && (
            <View style={styles.txtBox}>
              <Icon
                style={styles.icon}
                name="map-marker"
                size={20}
                color="white"
              />
              <Text style={styles.label}>
                {profile?.place}
                {profile?.place && distance_in_meters && ', '}
                {distance_label}
              </Text>
            </View>
          )}
        </View>
      </ImageBackground>
    </View>
  );
};

export default UserCard;
