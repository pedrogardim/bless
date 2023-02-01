import React from 'react';
import { View, Image, TouchableHighlight } from 'react-native';
import { IconButton, Text } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useTheme } from 'react-native-paper';
import { useSelector } from 'react-redux';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import UpgradeSwiper from './UpgradeSwiper/UpgradeSwiper';

import { birthdayToYearAge } from '../../../utils';

import styles from './styles';

const DUMMY_USER = {
  name: 'João Silva',
  images: [
    'https://images.pexels.com/photos/103123/pexels-photo-103123.jpeg?auto=compress&cs=tinysrgb&w=1600',
  ],
  birthday: new Date('2001-06-26'),
};

const ProfileScreen = ({ mainNavigation }) => {
  const { t } = useTranslation();
  const navigateToDetails = () => mainNavigation.navigate('EditProfile');
  const navigateToSettings = () => mainNavigation.navigate('Settings');
  const { colors } = useTheme();

  const { appUser } = useSelector(state => state.appUser);

  const {
    name,
    profile: { images, birthday },
  } = appUser;

  return (
    <View style={styles.MainContainer}>
      <View style={{ ...styles.container, ...styles.profilePicContainer }}>
        <View style={styles.imageBlock}>
          <TouchableHighlight
            style={styles.imageContainer}
            onPress={navigateToDetails}>
            {images[0] ? (
              <Image
                style={styles.image}
                source={{ uri: images[0] }}
                resizeMode="cover"
              />
            ) : (
              <View style={[styles.image]}>
                <Icon name="account" color="white" size={50} />
              </View>
            )}
          </TouchableHighlight>
          <IconButton
            icon="pencil"
            mode="contained"
            style={styles.editButton}
            containerColor={colors.primary}
            iconColor={'white'}
            onPress={navigateToDetails}
            size={16}
          />
        </View>
        <View style={styles.nameView}>
          <Text variant="headlineLarge">
            {`${name}${birthday ? `, ${birthdayToYearAge(birthday)}` : ''}`}
          </Text>
        </View>
      </View>
      <View style={styles.buttonsContainer}>
        <View style={styles.optionView}>
          <View style={styles.buttonContainer}>
            <IconButton
              icon="cog"
              mode="contained"
              iconColor="white"
              size={32}
              containerColor={colors.primary}
              onPress={navigateToSettings}
            />
            <Text style={styles.textLabel} variant="labelSmall">
              {t('ui.settings')}
            </Text>
          </View>
          <View style={styles.buttonContainer}>
            <IconButton
              icon="account"
              mode="contained"
              iconColor="white"
              containerColor={colors.primary}
              size={32}
              onPress={navigateToDetails}
            />
            <Text style={styles.textLabel} variant="labelSmall">
              {t('ui.profile')}
            </Text>
          </View>
        </View>
      </View>
      <UpgradeSwiper />
    </View>
  );
};

export default ProfileScreen;
