import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Link } from 'expo-router';
import { Text, ButtonIcon, Image, UserBadge } from 'uikit';
import { BannerReferAFriend } from 'components/Banners';
import { birthdayToYearAge } from '@utils';
import { useTranslation } from 'react-i18next';

const MOCK_USER = {
  name: 'Jessica Parker',
  plan: 'gold',
  profile: {
    images: ['https://source.unsplash.com/featured/?young-woman'],
    birthday: new Date('1998-05-07'),
  },
};

export default function Profile() {
  const { t } = useTranslation();
  return (
    <View className="flex-1">
      <View className="flex-row items-center justify-end absolute w-full">
        <ButtonIcon icon="cog" />
      </View>
      {/*=Content=*/}
      <View className="flex-1 justify-between">
        {/*=UserInfo+Buttons=*/}
        <View className="items-center justify-between gap-y-2 my-auto">
          {/*=Image=*/}
          <Image
            source={{ uri: MOCK_USER.profile.images[0] }}
            className="h-40 w-40 rounded-full"
          />
          {/*=Name=*/}
          <View className="flex-row items-center">
            <Text size="h2" bold>
              {MOCK_USER.name}, {birthdayToYearAge(MOCK_USER.profile.birthday)}
            </Text>
            {MOCK_USER.plan === 'gold' && <UserBadge className="m-2" />}
          </View>
          {/*=Buttons=*/}
          <View className="flex-row justify-evenly w-full my-2">
            <View className="items-center">
              <Link href="/settings/interests" asChild>
                <ButtonIcon
                  icon="account"
                  size="medium"
                  variant="primary"
                  className="mb-1"
                />
              </Link>
              <Text>Perfil</Text>
            </View>
            <View className="items-center">
              <Link href="/modal/paywall" asChild>
                <ButtonIcon
                  icon="tag-outline"
                  size="medium"
                  variant="primary"
                  className="mb-1"
                />
              </Link>
              <Text>Interesses</Text>
            </View>
          </View>
        </View>
        {/*==*/}
        <BannerReferAFriend className="mt-2 mb-auto" />
        {/*==*/}
        <Text className="text-gray-3 text-center mt-3">
          {
            'Parabéns! Você faz parte de um grupo especial de usuários que tem mais de 80% de Energia. Aproveite!'
          }
        </Text>
      </View>
    </View>
  );
}
