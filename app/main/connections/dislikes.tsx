import React from 'react';
import { View, RefreshControl } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import moment from 'moment';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ScrollContainer, Text, UserPhoto } from 'uikit';
import { NoResults, LoadingIndicator } from 'components';
import { undoRelation } from 'store/relationsSlice';
import { useGetDislikesQuery } from 'store/relationApi';

export default function Dislikes() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const router = useRouter();
  const { appUser } = useSelector(state => state.appUser);
  const {
    data: dislikes,
    isLoading,
    refetch
  } = useGetDislikesQuery(appUser._id);

  const userPlan = appUser.plan;
  // const userPlan = 'gold';

  const onItemPress = async (id: string) => {
    router.push({
      pathname: '/modal/userprofile',
      params: { userProfileId: id, screen: 'dislikes' }
    });
  };

  const onUndoPress = async (userId: string) => {
    if (userPlan !== 'gold') {
      router.push('/modal/paywall');
      return;
    }
    await dispatch(undoRelation(appUser._id, userId, 'dislikes'));
    refetch();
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
      {dislikes?.length === 0 && <NoResults variant="dislikes" />}
      {dislikes?.length > 0 && (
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
