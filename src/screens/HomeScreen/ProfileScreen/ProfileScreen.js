import { View, Image, TouchableHighlight } from 'react-native';
import { Button, IconButton, Text, Avatar } from 'react-native-paper';
import Swiper from 'react-native-swiper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTranslation } from 'react-i18next';
import { useTheme } from 'react-native-paper';

import styles from './styles';

const DUMMY_USER = {
  name: 'João Silva',
  photos: ['https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg'],
  birthday: new Date('2001-06-26'),
};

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

const ProfileScreen = ({ mainNavigation }) => {
  const { t } = useTranslation();
  const logout = () => mainNavigation.navigate('Auth');
  const details = () => mainNavigation.navigate('ProfileDetails');
  const settings = () => mainNavigation.navigate('Settings');
  const { colors } = useTheme();

  const { name, photos, birthday } = DUMMY_USER;

  const onUpgradeAccount = () => {};

  return (
    <View style={styles.MainContainer}>
      <View style={{ ...styles.container, ...styles.profilePicContainer }}>
        <View style={styles.imageBlock}>
          <TouchableHighlight
            style={styles.imageContainer}
            onPress={details}
          >
            <Image
              style={styles.image}
              source={{ uri: photos[0] }}
              resizeMode="cover"
            />
          </TouchableHighlight>
          <IconButton
            icon="pencil"
            mode="contained"
            style={styles.editButton}
            containerColor={colors.primary}
            iconColor={'white'}
            onPress={details}
            size={16}
          />
        </View>
        <View style={styles.nameView}>
          <Text variant="headlineLarge">
            {name}, {12}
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
              onPress={settings}
            />
            <Text
              style={styles.textLabel}
              variant="labelSmall"
            >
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
              onPress={details}
            />
            <Text
              style={styles.textLabel}
              variant="labelSmall"
            >
              {t('ui.profile')}
            </Text>
          </View>
        </View>
      </View>
      <View style={[styles.container, styles.premiumContainer]}>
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
            <View
              style={styles.slide}
              key={slide.icon}
            >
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

              <Text
                variant="bodyMedium"
                style={styles.slideText}
              >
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
    </View>
  );
};

export default ProfileScreen;
