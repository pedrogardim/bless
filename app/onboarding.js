import React from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { useRouter } from 'expo-router';
import { setAppStatusVar } from 'store/appStatusSlice';
import { Container, Text, Button, TextLink, Image } from 'uikit';
import { logEvent } from 'utils/analyticsUtils';
import Swiper from 'react-native-swiper';

const Onboarding = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const handleSkip = () => {
    dispatch(
      setAppStatusVar({
        key: 'onboardingCompleted',
        value: true
      })
    );
    logEvent('onboarding_completed');
    router.push('/login');
  };

  const slides = [
    {
      title: t('Onboarding.header1'),
      text: t('Onboarding.text1'),
      image: (
        <Image
          source={require('assets/images/onboarding-image1-2x.png')}
          className="w-[310] h-[238] self-center mt-8"
        />
      )
    },
    {
      title: t('Onboarding.header2'),
      text: t('Onboarding.text2'),
      image: (
        <Image
          source={require('assets/images/onboarding-image2.jpg')}
          className="w-[238] h-[238] object-contain self-center mt-8 rounded-full"
        />
      )
    },
    {
      title: t('Onboarding.header3'),
      text: t('Onboarding.text3'),
      image: (
        <Image
          source={require('assets/images/onboarding-image3.jpg')}
          className="w-[238] h-[238] object-contain self-center mt-8 rounded-full"
        />
      )
    },
    {
      title: t('Onboarding.header4'),
      text: t('Onboarding.text4'),
      image: (
        <Image
          source={require('assets/images/onboarding-image4.jpg')}
          className="w-[238] h-[238] object-contain self-center mt-8 rounded-full"
        />
      )
    }
  ];

  return (
    <Container className="justify-between">
      <View />
      <View className="h-[500]">
        <Swiper
          loop={false}
          dot={<View className="h-2 w-2 rounded-full bg-gray-1 mx-1" />}
          activeDot={<View className="h-2 w-2 rounded-full bg-primary mx-1" />}
        >
          {slides.map((slide, index) => (
            <View
              className="flex-1 justify-center items-center p-4"
              key={index}
            >
              <View>{slide.image}</View>
              <Text size="h3" className="font-sans-bold mt-8 mb-2 text-primary">
                {slide.title}
              </Text>
              <Text className="text-center text-gray-3 h-10">{slide.text}</Text>
            </View>
          ))}
        </Swiper>
      </View>

      <View>
        <Button
          onPress={handleSkip}
          label={t('Onboarding.signup')}
          block
          className="mb-6"
        />
        <TextLink
          onPress={handleSkip}
          align="center"
          label={t('Onboarding.login')}
          className="mb-6"
        />
      </View>
    </Container>
  );
};

export default Onboarding;
