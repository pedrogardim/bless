import React from 'react';
import { useRouter } from 'expo-router';
import { View } from 'react-native';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useGetUserMatchesQuery } from 'store/matchApi';
import { NoResults, LoadingIndicator, CustomRefreshControl } from 'components';
import { ScrollContainer, Text, UserPhoto } from 'uikit';
import { useCurrentUser } from 'modules/user/useCurrentUser';

export default function Matches() {
    const { t } = useTranslation();
    const router = useRouter();
    const appUser = useCurrentUser();
    const {
        data: matches,
        isLoading,
        refetch
    } = useGetUserMatchesQuery(appUser._id);

    const onItemPress = async (id: string, matchId: string) => {
        router.push({
            pathname: '/modal/userprofile',
            params: { userProfileId: id, screen: 'matches', matchId }
        });
    };

    if (isLoading) {
        return <LoadingIndicator showBackground={false} />;
    }

    return (
        <ScrollContainer
            refreshControl={
                <CustomRefreshControl refreshing={isLoading} onRefresh={refetch} />
            }
            className="p-4"
        >
            {matches?.length === 0 && <NoResults variant="matches" />}
            {matches?.length > 0 && (
                <>
                    <Text className="text-gray-3 text-center mb-4">
                        {t('connections.match')}
                    </Text>
                    <View className="flex-row flex-wrap">
                        {matches.map(({ userData, _id, isInstant }) => (
                            <UserPhoto
                                instantConnect={isInstant}
                                isOnline={userData.isOnline}
                                key={userData._id}
                                source={{ uri: userData.profileImage }}
                                label={userData.name}
                                className="mb-6 basis-1/2 px-1"
                                onPress={() => onItemPress(userData._id, _id)}
                            />
                        ))}
                    </View>
                </>
            )}
        </ScrollContainer>
    );
}
