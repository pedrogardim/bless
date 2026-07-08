import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { View } from 'react-native';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Modal, ScrollContainer, Text, UserPhoto } from 'uikit';
import { NoResults, LoadingIndicator, CustomRefreshControl } from 'components';
import useEnergy from 'hooks/useEnergy';
import { isUserGold } from 'utils/planUtils';
import { useCurrentUser } from 'modules/user/useCurrentUser';
import { trpc } from 'modules/common/trpc';

export default function LikesReceived() {
    const router = useRouter();
    const { t } = useTranslation();
    const { updateEnergy } = useEnergy();
    const appUser = useCurrentUser();

    const [openAlertModal, setOpenAlertModal] = useState(false);
    const [selectedUser, setSelectedUser] = useState<string | null>(null);

    const {
        data: receivedLikes,
        isLoading,
        refetch
    } = trpc.relation.getReceivedLikes.useQuery();

    const onItemPress = (userId: string) => {
        if (!isUserGold(appUser)) {
            setSelectedUser(userId);
            setOpenAlertModal(true);
        } else {
            openUserProfile(userId);
        }
    };

    const openUserProfile = (userId: string) => {
        const energyLeft = updateEnergy('revealLike');
        if (energyLeft < 0) return;
        setOpenAlertModal(false);
        router.push({
            pathname: '/modal/userprofile',
            params: { userProfileId: userId, screen: 'likesReceived' }
        });
    };

    if (isLoading) {
        return <LoadingIndicator showBackground={false} />;
    }

    return (
        <>
            <ScrollContainer
                refreshControl={
                    <CustomRefreshControl refreshing={isLoading} onRefresh={refetch} />
                }
                className="p-4"
            >
                {receivedLikes?.length === 0 && <NoResults variant="likesReceived" />}
                {receivedLikes && receivedLikes.length > 0 && (
                    <>
                        <Text className="text-gray-3 text-center mb-4">
                            {t('connections.likesReceived')}
                        </Text>
                        <View className="flex-row flex-wrap">
                            {receivedLikes.map(({ userData, relation }) => (
                                <UserPhoto
                                    blur={!isUserGold(appUser)}
                                    instantConnect={relation.type === 'superlike'}
                                    isOnline={userData.isOnline}
                                    key={userData._id}
                                    source={{ uri: userData.profileImage }}
                                    label={isUserGold(appUser) && userData.name}
                                    className="mb-6 basis-1/2 px-1"
                                    onPress={() => onItemPress(userData._id)}
                                />
                            ))}
                        </View>
                    </>
                )}
            </ScrollContainer>
            <Modal
                show={openAlertModal}
                title={t('connections.likesReceivedFreeModal.title')}
                text={t('connections.likesReceivedFreeModal.text')}
                ctaSecondary={{
                    label: t('connections.likesReceivedFreeModal.cancel'),
                    onPress: () => setOpenAlertModal(false)
                }}
                ctaPrimary={{
                    label: t('connections.likesReceivedFreeModal.ok'),
                    onPress: () => openUserProfile(selectedUser as string)
                }}
            />
        </>
    );
}
