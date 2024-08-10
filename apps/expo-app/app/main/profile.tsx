import React from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { Link, useRouter } from 'expo-router';
import { Text, ButtonIcon, UserBadge, UserPhoto, Container } from 'uikit';
import { BannerCompleteProfile, BannerReferAFriend } from 'components/Banners';
import { birthdayToYearAge } from 'utils';
import { isUserGold } from 'utils/planUtils';

export default function Profile() {
  const router = useRouter();
  const { t } = useTranslation();
  const { appUser } = useSelector(state => state.appUser);

  //to avoid error when deleting account

  const { plan } = appUser || {};
  const { images, firstName, birthday } = appUser?.profile || {
    images: [],
    birthday: new Date()
  };

  const { extraInterests, extraImages, completedBio } = appUser.rewards || {};

  const profileRewardsCompleted = extraInterests && extraImages && completedBio;

  return (
    <Container safeArea="none">
      <View className="flex-row items-center justify-end absolute w-full z-10">
        <Link href="/settings/preferences" asChild>
          <ButtonIcon icon="cog" />
        </Link>
      </View>
      {/*=Content=*/}
      <View className="flex-1 justify-between">
        {/*=UserInfo+Buttons=*/}
        <View className="items-center justify-between gap-y-2 my-auto">
          {/*=Image=*/}
          <UserPhoto
            className="h-36 w-36 rounded-full"
            source={{ uri: images[0] }}
            buttonIcon="edit"
            onPress={() => router.push('/settings/myphotos')}
            onButtonPress={() => router.push('/settings/myphotos')}
          />
          {/*=Name=*/}
          <View className="flex-row items-center">
            <Text size="h3" bold>
              {`${firstName || ''}, ${birthday && birthdayToYearAge(birthday)}`}
            </Text>
            {isUserGold(appUser) && <UserBadge className="m-2 ml-3" />}
          </View>
          {/*=Buttons=*/}
          <View className="flex-row justify-evenly w-full my-3">
            <View className="items-center">
              <Link href="/settings/edit" asChild>
                <ButtonIcon
                  icon="account"
                  size="medium"
                  variant="primary"
                  className="mb-1"
                />
              </Link>
              <Text>{t('profile.profile')}</Text>
            </View>
            <View className="items-center">
              <Link href="/settings/interests" asChild>
                <ButtonIcon
                  icon="tag-outline"
                  size="medium"
                  variant="primary"
                  className="mb-1"
                />
              </Link>
              <Text>{t('profile.interests')}</Text>
            </View>
            {/* <View className="items-center">
              <Link href="/settings/userposts" asChild>
                <ButtonIcon
                  icon="image-plus"
                  size="medium"
                  variant="primary"
                  className="mb-1"
                />
              </Link>
              <Text>{t('profile.posts')}</Text>
            </View> */}
          </View>
        </View>
        {/*==*/}
        {profileRewardsCompleted ? (
          <BannerReferAFriend className="mt-2 mb-auto" />
        ) : (
          <BannerCompleteProfile className="mt-2 mb-auto" />
        )}
        <Text className="text-gray-3 text-center mt-3">
          {appUser.energyLevel >= 80 ? t('profile.congratsText') : '\n'}
        </Text>
      </View>
    </Container>
  );
}
