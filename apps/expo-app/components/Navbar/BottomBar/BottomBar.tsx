import React, { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'expo-router';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { NavBar, EnergyBar } from 'uikit';
import useEnergy from 'hooks/useEnergy';
import { useSelector } from 'react-redux';
import { NavBarOption } from 'uikit/navigation/NavBar/NavBar';

const BottomBar = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const pathName = usePathname();
  const { energyLevel, canBeClaimed } = useEnergy({ claimCheckInterval: true });
  const [currentRoute, setCurrentRoute] = useState(pathName);
  const { badgeCounters } = useSelector(state => state.appStatus.appStatus);

  useEffect(() => {
    let path = pathName;
    if (pathName.includes('/main/connections')) {
      path = '/main/connections/matches';
    }
    setCurrentRoute(path);
  }, [pathName]);

  const routes: NavBarOption[] = [
    {
      label: t('bottomTabs.discover'),
      value: '/main/discover',
      icon: 'chart-bubble'
    },
    {
      label: t('bottomTabs.connections'),
      value: '/main/connections/matches',
      icon: 'link',
      badgeCount:
        (+badgeCounters?.matches ?? 0) +
        (+badgeCounters?.likesReceived ?? 0) +
        (+badgeCounters?.feed ?? 0)
    },
    { label: t('bottomTabs.chat'), value: '/main/chatList', icon: 'message' },
    { label: t('bottomTabs.profile'), value: '/main/profile', icon: 'account' }
  ];

  const handleOptionChange = (value: string) => {
    setCurrentRoute(value);
    router.replace(value);
  };

  return (
    <View className="px-3 pb-2">
      <EnergyBar
        value={energyLevel}
        className="mt-1 mb-2"
        rechargeAlert={canBeClaimed}
        rechargeLabel={t('energy.pressToRecharge')}
        onPress={() => router.push('/modal/myenergy')}
      />
      <NavBar
        variant="bottom"
        value={currentRoute}
        options={routes}
        onChange={(routeName: string) => handleOptionChange(routeName)}
      />
    </View>
  );
};
export default BottomBar;
