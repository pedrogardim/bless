import React, { useEffect } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { NoResults, LoadingIndicator } from 'components';
import { BubbleView, ButtonIcon, NavBar } from 'uikit';
import { type SortMode } from 'uikit/structure/AffinityBubble/AffinityBubble';
import classNames from 'classnames';

import useEnergy from 'hooks/useEnergy';

import { fetchRecommendations, setSortMode } from 'store/recommendationsSlice';

import { AppDispatch, RootState } from 'types/store';
import { UserRecommendation } from 'types/user';

export default function Discover() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { t } = useTranslation();
  const { recommendations, isLoading, sortMode, firstTimeFetched } =
    useSelector((state: RootState) => state.recommendations);

  const { updateEnergy } = useEnergy();

  const topNavbarOptions = [
    {
      value: 'affinity',
      label: t('topTabsDiscovery.affinity'),
      icon: 'set-center'
    },
    {
      value: 'distance',
      label: t('topTabsDiscovery.distance'),
      icon: 'map-marker'
    }
  ];

  const handleBubblePress = (item: UserRecommendation) => {
    router.push({
      pathname: '/modal/userprofile',
      params: { userProfileId: item._id, screen: 'discover' }
    });
  };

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
      <View className="flex-row justify-between">
        <NavBar
          options={topNavbarOptions}
          onChange={mode => handleChangeMode(mode as SortMode)}
          className="flex-1 mr-2 z-10"
          value={sortMode}
        />
        <ButtonIcon
          icon="tune"
          className="text-gray-2"
          onPress={() => router.push('/modal/filters')}
        />
      </View>
      {isLoading && <LoadingIndicator showBackground={false} />}
      {!isLoading && recommendations?.length > 0 && (
        <>
          <BubbleView
            data={recommendations}
            onItemPress={handleBubblePress}
            key={recommendations.length}
            className="-z-10"
            statusMode={sortMode}
          />
          <ButtonIcon
            icon="refresh"
            className={classNames('absolute bottom-4 right-4')}
            variant="primary"
            size="medium"
            onPress={refreshRecommendations}
          />
        </>
      )}

      {!isLoading && recommendations?.length === 0 && (
        <NoResults variant="discover" />
      )}
    </View>
  );
}
