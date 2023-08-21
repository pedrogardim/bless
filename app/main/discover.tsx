import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { NoResults, LoadingIndicator } from 'components';
import { BubbleView, ButtonIcon, NavBar } from 'uikit';
import classNames from 'classnames';

import useEnergy from 'hooks/useEnergy';

import { fetchRecommendations } from 'store/recommendationsSlice';

import { AppDispatch, RootState } from 'types/store';
import { User, UserRecommendation } from 'types/user';

type SortMode = 'affinity' | 'distance';

export default function Discover() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { t } = useTranslation();
  const { appUser } = useSelector((state: RootState) => state.appUser);
  const { recommendations, isLoading } = useSelector(
    (state: RootState) => state.recommendations
  );

  const { updateEnergy } = useEnergy();
  const [sortMode, setSortMode] = useState<SortMode>('affinity');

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
      updateEnergy('changeSortMode');
      dispatch(fetchRecommendations(sortMode));
    }
    setSortMode(selectedMode);
  };

  useEffect(() => {
    dispatch(fetchRecommendations(sortMode));
    updateEnergy('reloadRecomendations');
  }, [appUser.filter]);

  return (
    <View className="flex-1">
      <View className="flex-row justify-between">
        <NavBar
          options={topNavbarOptions}
          onChange={mode => handleChangeMode(mode as SortMode)}
          className="flex-1 mr-2"
          value={sortMode}
        />
        <ButtonIcon icon="tune" onPress={() => router.push('/modal/filters')} />
      </View>
      {isLoading && <LoadingIndicator showBackground={false} />}
      {!isLoading && recommendations?.length > 0 && (
        <>
          <BubbleView
            data={recommendations}
            onItemPress={handleBubblePress}
            key={recommendations.length}
          />
          <ButtonIcon
            icon="refresh"
            className={classNames('absolute bottom-4 right-4')}
            variant="primary"
            size="medium"
            onPress={() => {
              updateEnergy('reloadRecomendations');
              dispatch(fetchRecommendations(sortMode));
            }}
          />
        </>
      )}

      {!isLoading && recommendations?.length === 0 && (
        <NoResults variant="discover" />
      )}
    </View>
  );
}
