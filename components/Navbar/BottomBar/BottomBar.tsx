import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useRouter, usePathname } from 'expo-router';

import { useTranslation } from 'react-i18next';
import { NavBar, EnergyBar } from 'uikit';

const BottomBar = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const pathName = usePathname();
  const [currentRoute, setCurrentRoute] = useState(pathName);

  useEffect(() => {
    let path = pathName;
    if (pathName.includes('/main/connections')) {
      path = '/main/connections/matches';
    }
    setCurrentRoute(path);
  }, [pathName]);

  const routes = [
    {
      label: t('bottomTabs.discover'),
      value: '/main/discover',
      icon: 'chart-bubble',
    },
    {
      label: t('bottomTabs.connections'),
      value: '/main/connections/matches',
      icon: 'heart',
    },
    { label: t('bottomTabs.chat'), value: '/main/chatList', icon: 'message' },
    { label: t('bottomTabs.profile'), value: '/main/profile', icon: 'account' },
  ];

  const handleOptionChange = (value: string) => {
    setCurrentRoute(value);
    router.replace(value);
  };

  return (
    <View>
      <EnergyBar
        value={80}
        className="mt-3 mb-2"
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
