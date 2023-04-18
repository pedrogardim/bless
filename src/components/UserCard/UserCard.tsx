import React from 'react';
import { View, ImageBackground, Image } from 'react-native';
import { Text } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';

import { useTranslation } from 'react-i18next';

import styles from './styles';
//@ts-ignore
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
//@ts-ignore
import Tag from '../Tag/Tag';
import { birthdayToYearAge } from '@utils';
import { moreAboutMeIconsMap as iconsMap } from '@utils/profileUtils';
import NoPhotoMale from '@assets/images/undraw_male_avatar.png';
import NoPhotoFemale from '@assets/images/undraw_female_avatar.png';

type UserCardProps = {
  data: {
    name: string;
    profile: {
      images: string[];
      birthday: Date;
      faithDescription: string;
      place: string;
      interests: string[];
      gender: string;
      moreAboutMe: {
        [key: string]: string[];
      };
    };
    distance_in_meters: number;
    plan: string;
  };
};
const UserCard = ({ data }: UserCardProps) => {
  const { name, profile, distance_in_meters, plan } = data;
  const { t } = useTranslation();

  const distance_label =
    distance_in_meters > 0
      ? t('cards.distance_prefix') +
        Math.floor(distance_in_meters / 1000) +
        t('cards.distance_suffix')
      : '';

  const noPhoto =
    profile?.gender === 'male'
      ? Image.resolveAssetSource(NoPhotoMale).uri
      : Image.resolveAssetSource(NoPhotoFemale).uri;

  const cardImageSource = profile?.images[0] || noPhoto;

  return (
    <View style={styles.card}>
      <ImageBackground
        source={{ uri: cardImageSource }}
        style={styles.cardContent}
      >
        <LinearGradient
          colors={['transparent', 'black']}
          locations={[0.6, 0.8]}
          style={styles.gradientOverlay}
        />
        <View style={styles.userDetailContainer}>
          <Text variant="titleMedium" style={styles.name_style}>
            {name || ''}
            {profile?.birthday
              ? `, ${birthdayToYearAge(profile.birthday)}`
              : ''}{' '}
            {plan === 'gold' && (
              <Icon name="check-decagram" size={24} color="#fcc703" />
            )}
          </Text>
          {profile?.faithDescription && (
            <View style={styles.txtBox}>
              <Icon style={styles.icon} name="cross" size={20} color="white" />
              <Text style={styles.label} numberOfLines={1} ellipsizeMode="tail">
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
              <Text
                style={styles.label}
                numberOfLines={1}
                ellipsizeMode="middle"
              >
                {profile?.place}
                {!!(profile?.place && distance_in_meters) && ', '}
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
