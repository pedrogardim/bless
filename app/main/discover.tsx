import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSelector } from 'react-redux';
import useEnergy from 'hooks/useEnergy';
import { BubbleView, ButtonIcon, Spinner, NavBar } from 'uikit';
import { NoResults } from 'components';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import { useGetRecommendationsQuery } from 'store/recommendationApi';

type SortMode = 'affinity' | 'distance';

export default function Discover() {
  const router = useRouter();
  const { t } = useTranslation();
  const { appUser } = useSelector(state => state.appUser);
  const { updateEnergy } = useEnergy();
  const [sortMode, setSortMode] = useState<SortMode>('affinity');
  const {
    data: recommendations,
    isLoading,
    refetch
  } = useGetRecommendationsQuery({ userData: appUser, sortMode });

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

  const handleBubblePress = (item: unknown) => {
    router.push({
      pathname: '/modal/userprofile',
      params: { userProfileId: item._id }
    });
  };

  const handleChangeMode = (selectedMode: SortMode) => {
    if (selectedMode !== sortMode) updateEnergy('changeSortMode');
    setSortMode(selectedMode);
  };

  return (
    <View className="flex-1">
      <View className="flex-row justify-between">
        <NavBar
          options={topNavbarOptions}
          onChange={mode => handleChangeMode(mode)}
          className="flex-1 mr-2"
          value={sortMode}
        />
        <ButtonIcon icon="tune" onPress={() => router.push('/modal/filters')} />
      </View>
      {isLoading && <Spinner showBackground={false} />}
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
              //TODO: aplicar logica correta na integração
              updateEnergy('reloadRecomendations');
              refetch();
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
