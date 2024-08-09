import React, { useEffect } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { useDispatch, useSelector } from 'react-redux';
import { NoResults, LoadingIndicator } from 'components';

import { ButtonIcon } from 'uikit';
import { type SortMode } from 'uikit/structure/AffinityBubble/AffinityBubble';

import useEnergy from 'hooks/useEnergy';

import { fetchRecommendations, setSortMode } from 'store/recommendationsSlice';

import { AppDispatch, RootState } from 'types/store';
import { CardDeck } from 'modules/swipes/components/CardDeck';

export default function Discover() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { recommendations, isLoading, sortMode, firstTimeFetched } =
    useSelector((state: RootState) => state.recommendations);

  const { updateEnergy } = useEnergy();

  // const handleBubblePress = (item: UserRecommendation) => {
  //   router.push({
  //     pathname: '/modal/userprofile',
  //     params: { userProfileId: item._id, screen: 'discover' }
  //   });
  // };

  const handleChangeMode = (selectedMode: SortMode) => {
    if (selectedMode !== sortMode) {
      const energyLeft = updateEnergy('changeSortMode');
      if (energyLeft < 0) return;
      dispatch(fetchRecommendations(selectedMode));
    }
    dispatch(setSortMode(selectedMode));
  };

  const refreshRecommendations = () => {
    const energyLeft = updateEnergy('reloadRecomendations');
    if (energyLeft < 0) return;
    dispatch(fetchRecommendations());
  };

  useEffect(() => {
    if (!firstTimeFetched) dispatch(fetchRecommendations());
  }, []);

  return (
    <View className="flex-1">
      <ButtonIcon
        icon="tune"
        variant="primary"
        className="absolute right-2 top-2 z-50 shadow-lg"
        onPress={() => router.push('/modal/filters')}
      />
      {isLoading && <LoadingIndicator showBackground={false} />}
      {!isLoading && recommendations?.length > 0 && <CardDeck />}
      {!isLoading && recommendations?.length === 0 && (
        <NoResults variant="discover" />
      )}
    </View>
  );
}
