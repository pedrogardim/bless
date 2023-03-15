import React from 'react';
import { useDispatch } from 'react-redux';
import { View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import Swiper from 'react-native-swiper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTranslation } from 'react-i18next';
import { useTheme } from 'react-native-paper';
import { openPayWallModalModal } from '@store/appStatusSlice';

import styles from './styles';

const subscriptionSlides = [
  {
    icon: 'lightning-bolt',
  },
  {
    icon: 'arrow-u-left-top',
  },
  {
    icon: 'check-decagram',
  },
  {
    icon: 'creation',
  },
];

const UpgradeSwiper = () => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const dispatch = useDispatch();
  const onUpgradeAccount = () => dispatch(openPayWallModalModal());

  return (
    <View style={styles.container}>
      <Swiper
        showsButtons={false}
        loop={true}
        autoplayTimeout={4}
        autoplay
        activeDot={
          <View
            style={{ ...styles.activeDot, backgroundColor: colors.primary }}
          />
        }
      >
        {subscriptionSlides.map((slide, slideIndex) => (
          <View style={styles.slide} key={slide.icon}>
            <View style={styles.slideTitleContainer}>
              <Icon
                style={styles.slideIcon}
                name={slide.icon}
                size={20}
                color={colors.primary}
              />
              <Text variant="titleLarge">
                {t('subscription.slides.header' + (slideIndex + 1))}
              </Text>
            </View>

            <Text variant="bodyMedium" style={styles.slideText}>
              {t('subscription.slides.text' + (slideIndex + 1))}
            </Text>
          </View>
        ))}
      </Swiper>
      <Button
        style={styles.upgradeButton}
        onPress={onUpgradeAccount}
        containerColor={colors.primary}
        mode="contained"
      >
        {t('subscription.upgradeToBlessGold')}
      </Button>
    </View>
  );
};

export default UpgradeSwiper;
