import React from 'react';
import { View } from 'react-native';
import moment from 'moment';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ScrollContainer, Text, UserPhoto } from 'uikit';
import { NoResults, LoadingIndicator, CustomRefreshControl } from 'components';
import { isUserGold } from 'utils/planUtils';
import { useCurrentUser } from 'modules/user/useCurrentUser';
import { trpc } from 'modules/common/trpc';

export default function Dislikes() {
    const { t } = useTranslation();
    const router = useRouter();
    const appUser = useCurrentUser();
    const {
        data: dislikes,
        isLoading,
        refetch
    } = trpc.relation.list.useQuery({ userId: appUser._id, type: 'dislikes' });
    const { mutateAsync: undoRelation } = trpc.relation.undo.useMutation();

    const onItemPress = async (id: string) => {
        router.push({
            pathname: '/modal/userprofile',
            params: { userProfileId: id, screen: 'dislikes' }
        });
    };

    const onUndoPress = async (userId: string) => {
        if (!isUserGold(appUser)) {
            router.push({
                pathname: '/modal/paywall',
                params: {
                    title: t('connections.undoFreeModal.title'),
                    text: t('connections.undoFreeModal.text')
                }
            });
            return;
        }
        await undoRelation(userId);
        refetch();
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
            {dislikes?.length === 0 && <NoResults variant="dislikes" />}
            {dislikes && dislikes.length > 0 && (
                <>
                    <Text className="text-gray-3 text-center mb-4">
                        {t('connections.dislikes')}
                    </Text>
                    <View className="flex-row flex-wrap">
                        {dislikes.map(({ userData }) => (
                            <UserPhoto
                                key={userData._id}
                                source={{ uri: userData.profileImage }}
                                label={moment(userData.createdAt).format('DD/MM/YYYY')}
                                className="mb-6 basis-1/3 px-1"
                                buttonIcon="undo"
                                onPress={() => onItemPress(userData._id)}
                                onButtonPress={() => onUndoPress(userData._id)}
                            />
                        ))}
                    </View>
                </>
            )}
        </ScrollContainer>
    );
}
