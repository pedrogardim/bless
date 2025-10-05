import React from 'react';
import { View, ImageBackground } from 'react-native';
import { useTranslation } from 'react-i18next';

//@ts-expect-error not ts
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { birthdayToYearAge } from 'utils/index';
import { Text } from 'uikit/foundation';
import { LinearGradient } from 'expo-linear-gradient';
import { Recommendation } from '@vine/types/recommendation/type';
import { StatusTag } from 'uikit/feedback';

export const UserCard = ({ profile, distance, affinity }: Recommendation) => {
  const { t } = useTranslation();

  const distance_label =
    distance > 0
      ? t('cards.distance_prefix') +
        Math.floor(distance) +
        t('cards.distance_suffix')
      : '';

  const cardImageSource = {
    uri: profile?.images?.length ? profile.images[0] : ''
  };

  return (
    <View className="flex-1 bg-gray-2 m-0 rounded-4xl overflow-hidden">
      <ImageBackground
        source={cardImageSource}
        className="flex-1 w-full rounded-3xl pb-24"
      >
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.4)', 'rgba(0,0,0,0.7)']}
          className="absolute bottom-0 w-full h-full"
        />
        <View className="flex-1 justify-end px-4 gap-y-1">
          {affinity && (
            <StatusTag
              status="primary"
              iconName="set-center"
              size="medium"
              label={Math.round(affinity)}
            />
          )}
          <View className="flex-col w-full">
            <Text bold className="text-white text-3xl mr-2" numberOfLines={1}>
              {profile?.firstName || ''}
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
              {profile.church && (
                <View className="border border-white px-2 rounded-md flex-row">
                  <Icon
                    className="text-white mr-1 my-auto"
                    name="church"
                    size={16}
                  />
                  <Text className="text-white">
                    {t(`churches.${profile.church}`)}
                  </Text>
                </View>
              )}
              {profile.interests.map(item => (
                <View
                  className="border border-white px-2 rounded-lg"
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
