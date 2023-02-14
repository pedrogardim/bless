import React from 'react';
import { View, ImageBackground, Dimensions } from 'react-native';
import { Text } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';

import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import styles from './styles';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import NoPhoto from '../../../../assets/images/no-photo.jpg';
import { Tag } from '@ui/components';
import { birthdayToYearAge } from '../../../utils';
import { iconsMap } from '../../../screens/HomeScreen/ProfileScreen/EditProfile/MoreAboutMeModal/MoreAboutMeModal';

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

  let cardImageSource;

  if (profile?.images?.length > 0) {
    cardImageSource = { uri: profile.images[0] };
  } else {
    cardImageSource = { NoPhoto };
  }

  return (
    <View style={[styles.card, { height: cardHeight }]}>
      <ImageBackground source={cardImageSource} style={styles.news_image_style}>
        <LinearGradient
          colors={['transparent', 'transparent', 'rgba(0,0,0,0.5)']}
          style={styles.gradientOverlay}
        />
        <View style={styles.userDetailContainer}>
          <Text variant="titleMedium" style={styles.name_style}>
            {name || ''}
            {profile?.birthday
              ? `, ${birthdayToYearAge(profile.birthday)}`
              : ''}
          </Text>
          {profile?.faithDescription && (
            <View style={styles.txtBox}>
              <Icon style={styles.icon} name="cross" size={20} color="white" />
              <Text style={styles.label}>
                {profile?.faithDescription || ''}
              </Text>
            </View>
          )}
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
          {profile?.moreAboutMe && profile?.interests && (
            <View style={styles.tagContainer}>
              {Object.entries(profile.moreAboutMe)
                .filter(e => e[0] === 'church')
                .map(categ =>
                  categ[1].map(e => (
                    <Tag
                      label={t(`moreAboutMe.${e}`)}
                      key={e}
                      outlined
                      compact
                      icon={iconsMap[categ[0]]}
                    />
                  )),
                )}
              {profile.interests.map(item => (
                <Tag
                  label={t(`myInterests.${item}`)}
                  key={item}
                  outlined
                  compact
                />
              ))}
            </View>
          )}
        </View>
      </ImageBackground>
    </View>
  );
};

export default UserCard;
