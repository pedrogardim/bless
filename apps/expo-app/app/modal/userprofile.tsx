import React, { useState } from 'react';
import { Dimensions, View } from 'react-native';

import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSelector } from 'react-redux';

import Swiper from 'react-native-swiper';

import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import { birthdayToYearAge } from 'utils';

import {
    Container,
    Text,
    Image,
    StatusTag,
    UserStatus,
    UserBadge,
    TagCloud,
    TextLink,
    ButtonIcon
} from 'uikit';

import {
    BlockUserModal,
    ConnectActionBarWrapper,
    ReportUserModal,
    LoadingIndicator
} from 'components';

import { useGetUserProfileQuery } from 'store/userApi';
import { isUserGold } from 'utils/planUtils';
import { useCurrentUser } from 'modules/user/useCurrentUser';

export default function UserProfile() {
    const router = useRouter();
    const screenHeight = Dimensions.get('screen').height;
    const { t } = useTranslation();
    const appUser = useCurrentUser();
    // const { userProfile } = useSelector(state => state.appStatus.appStatus);
    const [openBlockModal, setOpenBlockModal] = useState(false);
    const [openReportModal, setOpenReportModal] = useState(false);
    const params = useLocalSearchParams();
    const { userProfileId, hideActionBar } = params;

    const { data: userProfile, isLoading } = useGetUserProfileQuery({
        _id: userProfileId,
        targetId: appUser._id
    });

    const isUserOnline =
        +new Date() - +new Date(userProfile?.lastActivityAt) <= 3600 * 1000;

    if (isLoading || !userProfile) {
        return (
            <Container safeArea="none" className="h-full">
                <LoadingIndicator />
            </Container>
        );
    }

    return (
        <>
            <ConnectActionBarWrapper
                itemId={userProfileId as string}
                hideActionBar={hideActionBar}
            >
                <Container safeArea="none" className="p-0 h-full mb-8">
                    <Swiper
                        loop={false}
                        dot={<View className="h-2 w-2 mb-8 rounded-full bg-gray-4 mx-1" />}
                        activeDot={
                            <View className="h-2 w-2 r mb-8 rounded-full bg-primary mx-1" />
                        }
                        style={[{ height: screenHeight / 2 }]}
                    >
                        {userProfile.profile.images.map((imageUrl: string) => (
                            <Image source={{ uri: imageUrl }} key={imageUrl} />
                        ))}
                    </Swiper>
                    <ButtonIcon
                        className="absolute top-6 right-4"
                        icon="close"
                        variant="primary"
                        size="small"
                        onPress={router.back}
                    />
                    <View
                        className={classNames(
                            'rounded-t-[30px] bg-background',
                            '-top-10 h-full',
                            'p-4 pt-6',
                            'items-center'
                        )}
                    >
                        <View className="flex-row justify-center gap-x-4">
                            {/* TODO: Remover IFs */}
                            {userProfile.affinity && (
                                <StatusTag
                                    status="primary"
                                    iconName="set-center"
                                    size="medium"
                                    label={Math.round(userProfile.affinity)}
                                />
                            )}
                            {typeof userProfile.distance !== 'undefined' && (
                                <StatusTag
                                    status="primary"
                                    iconName="map-marker"
                                    size="medium"
                                    label={Math.floor(userProfile.distance) + 'km'}
                                />
                            )}
                        </View>
                        {/* <Text size="h7" className="text-gray-3">
              {`${t(
                'userDetails.connectedAt',
              )} ${userProfile.connectedAt.toLocaleDateString('pt-BR')}`}
            </Text> */}

                        <View className="mt-4 items-start w-full">
                            <UserStatus showLabel isOnline={isUserOnline} />
                            <View className="flex-row items-center">
                                <Text size="h2" bold>
                                    {userProfile.profile.firstName}
                                    {userProfile.profile.lastName &&
                                        ` ${userProfile.profile.lastName}`}
                                    , {birthdayToYearAge(userProfile.profile.birthday)}
                                </Text>
                                {isUserGold(userProfile) && <UserBadge className="m-2" />}
                            </View>
                            {userProfile.profile.faithDescription && (
                                <Text size="h6" className="text-gray-5" numberOfLines={1}>
                                    {userProfile.profile.faithDescription}
                                </Text>
                            )}
                            {userProfile.profile.bio && (
                                <Text
                                    size="h6"
                                    className="text-gray-3 font-sans-italic mt-3"
                                    numberOfLines={3}
                                >
                                    {userProfile.profile.bio}
                                </Text>
                            )}
                            {
                                <View className="flex-row justify-center flex-wrap px-1 gap-1 mt-1">
                                    {!!userProfile.profile.church && (
                                        <StatusTag
                                            status="primary"
                                            size="small"
                                            iconName="church"
                                            label={t(`churches.${userProfile.profile.church}`)}
                                        />
                                    )}
                                    {!!userProfile.profile.maritalStatus && (
                                        <StatusTag
                                            status="neutral"
                                            size="small"
                                            label={t(
                                                `profiling.maritalStatus.${userProfile.profile.gender}.${userProfile.profile.maritalStatus}`
                                            )}
                                        />
                                    )}
                                    {!!userProfile.profile.drinkingHabits && (
                                        <StatusTag
                                            status="neutral"
                                            size="small"
                                            label={t(
                                                `profiling.drinkingHabits.${userProfile.profile.drinkingHabits}`
                                            )}
                                        />
                                    )}
                                </View>
                            }
                        </View>
                        <TagCloud
                            options={userProfile.profile.interests.map((tag: string) => ({
                                value: tag,
                                label: t(`MyInterests.${tag}`)
                            }))}
                            selection={appUser?.profile?.interests}
                            className="mt-2"
                        />
                        {userProfile.profile.interests.length > 0 && (
                            <Text size="h7" className="text-gray-3 mt-2 mb-4">
                                {t('userDetails.commonInterrests')}
                            </Text>
                        )}
                        <View className="flex-row mt-4 w-full justify-between px-4">
                            <TextLink
                                label="Bloquear usuário"
                                className="text-gray-3"
                                onPress={() => setOpenBlockModal(true)}
                            />
                            <TextLink
                                label="Denunciar usuário"
                                className="text-gray-3"
                                onPress={() => setOpenReportModal(true)}
                            />
                        </View>
                    </View>
                </Container>
            </ConnectActionBarWrapper>
            <BlockUserModal
                show={openBlockModal}
                userProfile={userProfile}
                onClose={() => {
                    setOpenBlockModal(false);
                    router.back();
                }}
                className="mx-4"
            />
            <ReportUserModal
                show={openReportModal}
                userProfile={userProfile}
                onClose={() => {
                    setOpenReportModal(false);
                    router.back();
                }}
                className="mx-4"
            />
        </>
    );
}
