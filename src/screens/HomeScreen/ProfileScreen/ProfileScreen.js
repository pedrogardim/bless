import React, { useState, useEffect } from 'react';
import { View, Image, TouchableHighlight } from 'react-native';
import { IconButton, Text } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useTheme } from 'react-native-paper';
import { useSelector } from 'react-redux';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import UpgradeSwiper from './UpgradeSwiper/UpgradeSwiper';
import SubscriptionStatus from './SubscriptionStatus/SubscriptionStatus';

import { birthdayToYearAge } from '@utils';

import styles from './styles';

const ProfileScreen = ({ navigation }) => {
  const [showUpgrade, setShowUpgrade] = useState(true);
  const { t } = useTranslation();
  const navigateToDetails = () => navigation.navigate('EditProfile');
  const navigateToSettings = () => navigation.navigate('Settings');
  const { colors } = useTheme();

  const { appUser } = useSelector(state => state.appUser);

  useEffect(() => {
    setShowUpgrade(appUser.plan === 'free' || !appUser.plan);
  }, [appUser.plan]);

  return (
    <View style={styles.MainContainer}>
      <View style={{ ...styles.container, ...styles.profilePicContainer }}>
        <View style={styles.imageBlock}>
          <TouchableHighlight
            style={styles.imageContainer}
            onPress={navigateToDetails}
          >
            {appUser.profile.images[0] ? (
              <Image
                style={styles.image}
                source={{ uri: appUser.profile.images[0] }}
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
          <Text variant="headlineMedium">{appUser.name}</Text>
          {appUser.profile.birthday && (
            <Text variant="titleLarge">
              {birthdayToYearAge(appUser.profile.birthday)} {t('cards.years')}
            </Text>
          )}
        </View>
      </View>
      <View style={styles.buttonsContainer}>
        <View style={styles.optionView}>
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
              {t('ui.preferences')}
            </Text>
          </View>
        </View>
      </View>
      {showUpgrade && <UpgradeSwiper />}
      {!showUpgrade && <SubscriptionStatus user={appUser} />}
    </View>
  );
};

export default ProfileScreen;
