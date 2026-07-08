import React from 'react';
import { View } from 'react-native';
import { useDispatch } from 'react-redux';
import moment from 'moment';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ScrollContainer, Text, UserPhoto } from 'uikit';
import { NoResults, LoadingIndicator, CustomRefreshControl } from 'components';
import { isUserGold } from 'utils/planUtils';
import { RelationType } from 'types/relations';
import { useCurrentUser } from 'modules/user/useCurrentUser';
import { trpc } from 'modules/common/trpc';

export default function Likes() {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const router = useRouter();
    const appUser = useCurrentUser();
    const { data: likes, isLoading, refetch } = trpc.relation.list.useQuery({ userId: appUser._id, type: 'likes' });
    const { mutateAsync: undoRelation } = trpc.relation.undo.useMutation();

    const onItemPress = async (id: string, relationType: RelationType) => {
        router.push({
            pathname: '/modal/userprofile',
            params: { userProfileId: id, screen: 'likes', relationType }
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
            {likes && likes.length === 0 && <NoResults variant="likes" />}
            {likes && likes.length > 0 && (
                <>
                    <Text className="text-gray-3 text-center mb-4">
                        {t('connections.likes')}
                    </Text>
                    <View className="flex-row flex-wrap">
                        {likes.map(({ userData, type, createdAt }) => (
                            <UserPhoto
                                key={userData._id}
                                source={{ uri: userData.profileImage }}
                                label={moment(createdAt).format('DD/MM/YYYY')}
                                className="mb-6 basis-1/3 px-1"
                                buttonIcon="undo"
                                onPress={() => onItemPress(userData._id, type)}
                                onButtonPress={() => onUndoPress(userData._id)}
                            />
                        ))}
                    </View>
                </>
            )}
        </ScrollContainer>
    );
}
