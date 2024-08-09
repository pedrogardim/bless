import React from 'react';
import { View, ImageBackground } from 'react-native';
// import { LinearGradient } from 'expo-linear-gradient';

import { useTranslation } from 'react-i18next';

// import styles from "./styles";
const styles = {};
//@ts-expect-error not ts
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Tag } from '../../../../uikit/forms/Tag';
import { birthdayToYearAge } from 'utils/index';
import { moreAboutMeIconsMap as iconsMap } from 'utils/profileUtils';
import { Text } from 'uikit/foundation';
// import { LinearGradient } from 'expo-linear-gradient';

type UserCardProps = {
  data: {
    name: string;
    profile: {
      firstName: string;
      lastName: string;
      images: string[];
      birthday: Date;
      faithDescription: string;
      place: string;
      interests: string[];
      moreAboutMe: {
        [key: string]: string[];
      };
    };
    distance: number;
  };
};
export const UserCard = ({ data }: UserCardProps) => {
  const { name, profile, distance } = data;
  const { t } = useTranslation();

  const distance_label =
    distance > 0
      ? t('cards.distance_prefix') +
        Math.floor(distance) +
        t('cards.distance_suffix')
      : '';

  let cardImageSource;

  if (profile?.images?.length > 0) {
    cardImageSource = { uri: profile.images[0] };
  } else {
    cardImageSource = { uri: '' };
  }

  return (
    <View className="flex-1 bg-gray-2 m-0 rounded-3xl overflow-hidden">
      <ImageBackground
        source={cardImageSource}
        className="flex-1 w-full rounded-3xl pb-20"
      >
        {/* <LinearGradient
          colors={['transparent', 'transparent', 'rgba(0,0,0,0.5)']}
          className="absolute bottom-0 w-full h-20"
        /> */}
        <View className="flex-1 justify-end px-4 gap-y-1">
          <View className="flex-col w-full">
            <Text bold className="text-white text-3xl mr-2" numberOfLines={1}>
              {profile.firstName || ''}
              {profile?.birthday
                ? `, ${birthdayToYearAge(profile.birthday)}`
                : ''}
            </Text>
            <View>
              {profile?.faithDescription && (
                <View className="flex-row gap-x-1">
                  <Icon name="cross" size={18} color="white" />
                  <Text bold className="text-gray-0" numberOfLines={1}>
                    {profile?.faithDescription || ''}
                  </Text>
                </View>
              )}
              {distance > 0 && (
                <View className="flex-row gap-x-1">
                  <Icon name="map-marker" size={18} color="white" />
                  <Text className="text-white">{distance_label}</Text>
                </View>
              )}
            </View>
          </View>
          {profile?.interests && (
            <View className="flex-1 flex-row flex-wrap max-h-[52px] overflow-hidden gap-1">
              {/* {Object.entries(profile.interests)
                .filter(e => e[0] === 'church')
                .map(categ =>
                  categ[1].map(e => (
                    <Tag label={t(`MyInterests.${e}`)} key={e} />
                  ))
                )} */}
              {profile.interests.map(item => (
                <View
                  className="border border-white px-1 rounded-md"
                  key={item}
                >
                  <Text className="text-white">{t(`MyInterests.${item}`)}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      </ImageBackground>
    </View>
  );
};

export default UserCard;
