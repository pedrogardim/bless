import React, { useState, useEffect, useCallback } from 'react';
import { View, RefreshControl } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import moment from 'moment';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Modal, ScrollContainer, Text, UserPhoto, Spinner } from 'uikit';
import { NoResults } from 'components';
import { loadSwipeHistory, undoRelation } from 'store/relationsSlice';
import useGetCompleteProfile from 'hooks/useGetCompleteProfile';

export default function Likes() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const router = useRouter();
  const { appUser } = useSelector(state => state.appUser);
  const { likes, isLoading } = useSelector(state => state.relations);

  const { isLoading: isProfileLoading, loadUserData } = useGetCompleteProfile({
    modal: true
  });

  const userPlan = appUser.plan;
  // const userPlan = 'gold';

  const onItemPress = async (id: string) => {
    await loadUserData(id);
  };

  const onUndoPress = (userId: string) => {
    if (userPlan !== 'gold') {
      router.push('/modal/paywall');
      return;
    }
    dispatch(undoRelation(appUser._id, userId, 'likes'));
  };

  const load = useCallback(() => {
    if (appUser._id) {
      dispatch(loadSwipeHistory(appUser._id, 'like'));
    }
  }, [appUser, dispatch]);

  useEffect(load, [load]);

  if (likes.length === 0) return <NoResults variant="likes" />;

  return (
    <ScrollContainer
      refreshControl={
        <RefreshControl refreshing={isLoading} onRefresh={load} />
      }
    >
      <Text className="text-gray-3 text-center mb-4">
        {t('connections.likes')}
      </Text>
      <View className="flex-row flex-wrap">
        {likes.map(({ userData }) => (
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
      {isProfileLoading && <Spinner />}
    </ScrollContainer>
  );
}
