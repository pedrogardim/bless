import React, { useState, useEffect, useCallback } from 'react';
import { View, RefreshControl } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import moment from 'moment';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ScrollContainer, Text, UserPhoto, Spinner } from 'uikit';
import { NoResults } from 'components';
import { loadSwipeHistory, undoRelation } from 'store/relationsSlice';
import useGetCompleteProfile from 'hooks/useGetCompleteProfile';

export default function Dislikes() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const router = useRouter();
  const { appUser } = useSelector(state => state.appUser);
  const { dislikes, isLoading } = useSelector(state => state.relations);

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
    dispatch(undoRelation(appUser._id, userId, 'dislikes'));
  };

  const load = useCallback(() => {
    if (appUser._id) {
      dispatch(loadSwipeHistory(appUser._id, 'dislike'));
    }
  }, [appUser, dispatch]);

  useEffect(load, [load]);

  if (dislikes.length === 0) return <NoResults variant="dislikes" />;

  return (
    <ScrollContainer
      refreshControl={
        <RefreshControl refreshing={isLoading} onRefresh={load} />
      }
    >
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
      {isProfileLoading && <Spinner />}
    </ScrollContainer>
  );
}
