import React, { useState, useEffect } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSelector, useDispatch } from 'react-redux';
import { getCards } from '@store/cardsSlice';
import useEnergy from '@hooks/useEnergy';
import { BubbleView, ButtonIcon, Spinner, NavBar } from 'uikit';
import { NoResults } from 'components';

// TODO: remover depois de testes
import { bubbleData } from '@utils/mockData/bubbleData';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';

export default function Discover() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { appUser } = useSelector(state => state.appUser);
  const { cards, isLoading } = useSelector(state => state.cards);
  const [mode, setMode] = useState<'affinity' | 'distance'>('affinity');
  const { updateEnergy } = useEnergy();

  const topNavbarOptions = [
    {
      value: 'affinity',
      label: t('topTabsDiscovery.affinity'),
      icon: 'set-center',
    },
    {
      value: 'distance',
      label: t('topTabsDiscovery.distance'),
      icon: 'map-marker',
    },
  ];

  // useEffect(() => {
  //   //TODO: rename "cards" to "recommendations"
  //   dispatch(getCards(appUser));
  // }, [dispatch, appUser]);

  const handleBubblePress = (item: unknown, index: number) => {
    router.push('/modal/userprofile');
  };

  return (
    <View className="flex-1">
      <View className="flex-row justify-between">
        <NavBar
          options={topNavbarOptions}
          onChange={item => setMode(item)}
          className="flex-1 mr-2"
          value={mode}
        />
        <ButtonIcon icon="tune" onPress={() => router.push('/modal/filters')} />
      </View>
      {isLoading && <Spinner showBackground={false} />}
      {/* {cards.items?.length > 0 && ( */}
      {!isLoading && (
        <BubbleView
          //TODO: remover depois de testes
          // data={cards.items}

          data={bubbleData}
          onItemPress={handleBubblePress}
        />
      )}
      {/* )} */}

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

      {/* {cards.items?.length === 0 && <NoResults variant="discover" />} */}
    </View>
  );
}
