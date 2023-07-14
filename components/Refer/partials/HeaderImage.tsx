import React from 'react';
import { View, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image, Text } from 'uikit';
import { useTranslation } from 'react-i18next';

const screenHeight = Dimensions.get('screen').height;
const screeWidth = Dimensions.get('screen').width;

export default function HeaderImage() {
  const { top } = useSafeAreaInsets();
  const { t } = useTranslation();

  return (
    <>
      <Text
        className="text-success text-center absolute w-full"
        size="h3"
        bold
        style={{ top }}
      >
        {t('referAFriend.title')}
      </Text>
      <View
        className="rounded-b-full overflow-hidden absolute -z-10"
        style={{
          width: screeWidth * 2,
          right: -screeWidth / 2,
          height: screenHeight,
          top: -screenHeight / 2,
        }}
      >
        <Image
          source={require('@assets/images/onboarding-image2.jpg')}
          className="bottom-0 absolute"
          style={{
            height: screenHeight / 2,
            width: screeWidth,
            right: screeWidth / 2,
          }}
        />
        <View className="absolute w-full h-full bg-black opacity-40 z-10" />
      </View>
      <View style={{ height: screenHeight / 2, marginTop: -top }} />
    </>
  );
}
