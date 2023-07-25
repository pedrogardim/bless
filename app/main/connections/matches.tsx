import React, { useCallback, useEffect } from 'react';
import { RefreshControl, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { ScrollContainer, Spinner, Text, UserPhoto } from 'uikit';
import { NoResults } from 'components';

import { loadMatches } from 'store/matchesSlice';
import { setAppStatusVar } from 'store/appStatusSlice';
import useGetCompleteProfile from 'hooks/useGetCompleteProfile';

export default function Matches() {
  const { t } = useTranslation();
  const router = useRouter();
  const dispatch = useDispatch();
  const { appUser } = useSelector(state => state.appUser);
  const { matches, isLoading } = useSelector(state => state.matches);

  const { isLoading: isProfileLoading, loadUserData } = useGetCompleteProfile();

  const onItemPress = async (id: string) => {
    const userData = await loadUserData(id);
    dispatch(
      setAppStatusVar({
        key: 'userProfile',
        value: userData
      })
    );
    router.push('/modal/userprofile');
  };

  const load = useCallback(() => {
    if (appUser._id) {
      dispatch(loadMatches(appUser._id));
    }
  }, [appUser, dispatch]);

  useEffect(load, [load]);

  if (matches.length === 0) return <NoResults variant="matches" />;

  return (
    <ScrollContainer
      refreshControl={
        <RefreshControl refreshing={isLoading} onRefresh={load} />
      }
    >
      <Text className="text-gray-3 text-center mb-4">
        {t('connections.match')}
      </Text>
      <View className="flex-row flex-wrap">
        {matches.map(({ userData }, index) => (
          <UserPhoto
            instantConnect={userData.connectionType === 'superlike'}
            isOnline={userData.isOnline}
            key={index}
            source={{ uri: userData.profileImage }}
            label={userData.name}
            className="mb-6 basis-1/2 px-1"
            onPress={() => onItemPress(userData._id)}
          />
        ))}
      </View>
      {isProfileLoading && <Spinner />}
    </ScrollContainer>
  );
}
