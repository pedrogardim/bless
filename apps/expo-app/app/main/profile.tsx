import React from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { Link, useRouter } from 'expo-router';
import { Text, ButtonIcon, UserBadge, UserPhoto, Container } from 'uikit';
import { BannerCompleteProfile, BannerReferAFriend } from 'components/Banners';
import { birthdayToYearAge } from 'utils';
import { isUserGold } from 'utils/planUtils';
import { useCurrentUser } from 'modules/user/useCurrentUser';

export default function Profile() {
    const router = useRouter();
    const { t } = useTranslation();
    const appUser = useCurrentUser();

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
            <View className="flex-row items-center justify-end absolute w-full z-10 right-4">
                <ButtonIcon
                    icon="cog"
                    onPress={() => router.push('/settings/preferences')}
                />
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
                            <ButtonIcon
                                icon="account"
                                size="medium"
                                variant="primary"
                                className="mb-1"
                                onPress={() => router.push('/settings/edit')}
                            />
                            <Text>{t('profile.profile')}</Text>
                        </View>
                        <View className="items-center">
                            <ButtonIcon
                                icon="tag-outline"
                                size="medium"
                                variant="primary"
                                className="mb-1"
                                onPress={() => router.push('/settings/interests')}
                            />
                            <Text>{t('profile.interests')}</Text>
                        </View>
                    </View>
                </View>
                {/*==*/}
                {profileRewardsCompleted ? (
                    <BannerReferAFriend className="mt-2 mb-auto" />
                ) : (
                    <BannerCompleteProfile className="mt-2 mb-auto" />
                )}
                {appUser.energyLevel >= 80 && (
                    <Text className="text-gray-3 text-center mt-3">
                        {t('profile.congratsText')}
                    </Text>
                )}
            </View>
        </Container>
    );
}
