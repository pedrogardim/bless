import React, { useState, useEffect } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSelector, useDispatch } from 'react-redux';
import { getCards } from 'store/cardsSlice';
import { setAppStatusVar } from 'store/appStatusSlice';
import useEnergy from 'hooks/useEnergy';
import { BubbleView, ButtonIcon, Spinner, NavBar } from 'uikit';
import { NoResults } from 'components';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';

type SortMode = 'affinity' | 'distance';

export default function Discover() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { appUser } = useSelector(state => state.appUser);
  const { cards, isLoading } = useSelector(state => state.cards);
  const [sortMode, setSortMode] = useState<SortMode>('affinity');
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

  useEffect(() => {
    //TODO: rename "cards" to "recommendations"
    //TODO: detect filter change to consume energy
    dispatch(getCards(appUser, sortMode));
  }, [dispatch, sortMode, appUser]);

  const handleBubblePress = (item: unknown, index: number) => {
    dispatch(
      setAppStatusVar({
        key: 'userProfile',
        value: item
      })
    );
    router.push('/modal/userprofile');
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
      {!isLoading && cards.items?.length > 0 && (
        <>
          <BubbleView data={cards.items} onItemPress={handleBubblePress} />

          <ButtonIcon
            icon="refresh"
            className={classNames('absolute bottom-4 right-4')}
            variant="primary"
            size="medium"
            onPress={() => {
              //TODO: logica correta na integração
              updateEnergy('recharge');
            }}
          />
        </>
      )}

      {!isLoading && cards.items?.length === 0 && (
        <NoResults variant="discover" />
      )}
    </View>
  );
}
