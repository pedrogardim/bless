import React from 'react';
import { useRouter } from 'expo-router';
import { RefreshControl, View } from 'react-native';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useGetUserMatchesQuery } from 'store/matchApi';
import { NoResults, LoadingIndicator } from 'components';
import { ScrollContainer, Text, UserPhoto } from 'uikit';

export default function Matches() {
  const { t } = useTranslation();
  const router = useRouter();
  const { appUser } = useSelector(state => state.appUser);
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
        <RefreshControl refreshing={isLoading} onRefresh={refetch} />
      }
      className="flex-1"
    >
      {matches?.length === 0 && <NoResults variant="matches" />}
      {matches?.length > 0 && (
        <>
          <Text className="text-gray-3 text-center mb-4">
            {t('connections.match')}
          </Text>
          <View className="flex-row flex-wrap">
            {matches.map(({ userData, _id }) => (
              <UserPhoto
                instantConnect={userData.connectionType === 'superlike'}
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
