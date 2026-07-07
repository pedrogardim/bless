import React from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Container, Image, StatusTag, Text } from 'uikit';
import { LoadingIndicator } from 'components';
import { useSelector } from 'react-redux';
import { useGetUserProfileQuery } from 'store/userApi';
import { useCurrentUser } from 'modules/user/useCurrentUser';

export default function Match() {
    const { t } = useTranslation();
    const appUser = useCurrentUser();
    const router = useRouter();
    const { userProfileId, matchId } = useLocalSearchParams();

    const { data: userProfile, isLoading } = useGetUserProfileQuery({
        _id: userProfileId,
        targetId: appUser._id
    });

    if (isLoading) return <LoadingIndicator />;

    return (
        <Container className="items-center justify-between">
            <View />
            <View className="items-center">
                <Image
                    source={{
                        uri: appUser.profile.images[0]
                    }}
                    className="w-[200] h-[200] ml-24 rounded-full"
                />
                <StatusTag
                    status="primary"
                    iconName="set-center"
                    size="medium"
                    label={Math.round(userProfile?.affinity)}
                    className="self-end mt-4 mr-2"
                />
                <Image
                    source={{
                        uri: userProfile?.profile?.images[0]
                    }}
                    className="w-[200] h-[200] mr-24 -mt-28 rounded-full"
                />
            </View>
            <View className="items-center">
                <Text size="h1" bold>
                    {t('match.connected')}
                </Text>
                <Text className="text-gray-3 text-center">
                    {t('match.someonewaiting')}
                </Text>
            </View>
            <View className="w-full">
                <Button
                    label={t('match.sendamessage')}
                    block
                    className="mb-2"
                    onPress={() =>
                        router.replace(
                            matchId
                                ? {
                                    pathname: '/chat',
                                    params: {
                                        matchId: matchId,
                                        userId: userProfile._id
                                    }
                                }
                                : '/main/chatList'
                        )
                    }
                />
                <Button
                    label={t('match.moreconnections')}
                    variant="secondary"
                    block
                    onPress={() => router.replace('/main/discover')}
                />
            </View>
        </Container>
    );
}
