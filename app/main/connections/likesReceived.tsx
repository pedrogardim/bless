import React, { useState, useEffect, useCallback } from 'react';
import { View, RefreshControl } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Modal, ScrollContainer, Text, UserPhoto, Spinner } from 'uikit';
import { NoResults } from 'components';
import { loadReceivedLikes } from 'store/relationsSlice';
import useGetCompleteProfile from 'hooks/useGetCompleteProfile';

export default function LikesReceived() {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const [openModal, setOpenModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<string | null>(null);

  const { appUser } = useSelector(state => state.appUser);
  const { receivedLikes, isLoading } = useSelector(state => state.relations);

  const { isLoading: isProfileLoading, loadUserData } = useGetCompleteProfile({
    modal: true
  });

  const userPlan = appUser.plan;
  // const userPlan = 'gold';

  const openUserModal = async (userId: string) => {
    console.log(userId);
    await loadUserData(userId);
  };

  const onPressHandler = (userId: string) => {
    if (userPlan !== 'gold') {
      setOpenModal(true);
      setSelectedUser(userId);
    } else {
      openUserModal(userId);
    }
  };

  const onFreeUserConfirm = () => {
    //TODO: consumir energia
    setOpenModal(false);
    openUserModal(selectedUser as string);
  };

  const load = useCallback(() => {
    if (appUser._id) {
      dispatch(loadReceivedLikes(appUser._id));
    }
  }, [appUser, dispatch]);

  useEffect(load, [load]);

  if (receivedLikes.length === 0) return <NoResults variant="likesReceived" />;

  return (
    <>
      <ScrollContainer
        refreshControl={
          <RefreshControl refreshing={isLoading} onRefresh={load} />
        }
      >
        <Text className="text-gray-3 text-center mb-4">
          {t('connections.likesReceived')}
        </Text>
        <View className="flex-row flex-wrap">
          {receivedLikes.map(({ userData, relation }) => (
            <UserPhoto
              blur={userPlan !== 'gold'}
              instantConnect={relation.type === 'superlike'}
              isOnline={userData.isOnline}
              key={userData._id}
              source={{ uri: userData.profileImage }}
              label={userPlan === 'gold' && userData.name}
              className="mb-6 basis-1/2 px-1"
              onPress={() => onPressHandler(userData._id)}
            />
          ))}
        </View>
      </ScrollContainer>
      {isProfileLoading && <Spinner />}
      <Modal
        show={openModal}
        title={t('connections.likesReceivedFreeModal.title')}
        text={t('connections.likesReceivedFreeModal.text')}
        ctaSecondary={{
          label: t('connections.likesReceivedFreeModal.cancel'),
          onPress: () => setOpenModal(false)
        }}
        ctaPrimary={{
          label: t('connections.likesReceivedFreeModal.ok'),
          onPress: onFreeUserConfirm
        }}
      />
    </>
  );
}
