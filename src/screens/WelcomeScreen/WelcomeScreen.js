import React from 'react';
import { View, Image } from 'react-native';
import { Button, Text } from 'react-native-paper';
import Swiper from 'react-native-swiper';
import { useTranslation } from 'react-i18next';

import { useDispatch } from 'react-redux';
import { setAppStatusVar } from '@store/appStatusSlice';

import useGetStyles from './useGetstyles';

const WelcomeScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { styles } = useGetStyles();

  const handleSkip = () => {
    dispatch(
      setAppStatusVar({
        key: 'welcomeCompleted',
        value: true,
      }),
    );
    navigation.navigate('Login');
  };

  const slides = [
    {
      title: t('WelcomeScreen.header1'),
      text: t('WelcomeScreen.text1'),
      icon: (
        <Image
          source={require('@assets/images/undraw_high_five.png')}
          style={styles.image}
          resizeMode="contain"
        />
      ),
    },
    {
      title: t('WelcomeScreen.header2'),
      text: t('WelcomeScreen.text2'),
      icon: (
        <Image
          source={require('@assets/images/undraw_mobile_posts.png')}
          style={styles.image}
          resizeMode="contain"
        />
      ),
    },
    {
      title: t('WelcomeScreen.header3'),
      text: t('WelcomeScreen.text3'),
      icon: (
        <Image
          source={require('@assets/images/undraw_public_discussion.png')}
          style={styles.image}
          resizeMode="contain"
        />
      ),
    },
    {
      title: t('WelcomeScreen.header4'),
      text: t('WelcomeScreen.text4'),
      icon: (
        <Image
          source={require('@assets/images/undraw_love_it.png')}
          style={styles.image}
          resizeMode="contain"
        />
      ),
    },
  ];

  return (
    <View style={styles.container}>
      <Swiper
        loop={false}
        dot={<View style={styles.swiperDot} />}
        activeDot={<View style={styles.swiperActiveDot} />}
        containerStyle={styles.swiperContainer}
      >
        {slides.map((slide, index) => (
          <View style={styles.slide} key={index}>
            <View>{slide.icon}</View>
            <Text variant="displaySmall" style={styles.title}>
              {slide.title}
            </Text>
            <Text variant="bodyLarge" style={styles.text}>
              {slide.text}
            </Text>
          </View>
        ))}
      </Swiper>

      <View style={styles.buttonsContainer}>
        <Button
          uppercase
          contentStyle={styles.buttonContinue}
          icon="chevron-right"
          onPress={handleSkip}
        >
          {t('WelcomeScreen.skip')}
        </Button>
      </View>
    </View>
  );
};

export default WelcomeScreen;
