import React, { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { NavBar } from 'uikit';
import { useSelector } from 'react-redux';

const TopBar = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const pathName = usePathname();
  const [currentRoute, setCurrentRoute] = useState('');
  const { badgeCounters } = useSelector(state => state.appStatus.appStatus);

  useEffect(() => {
    setCurrentRoute(pathName);
  }, [pathName]);

  const routes = [
    // {
    //   label: t('topTabs.feed'),
    //   value: '/main/connections/feed',
    //   icon: 'format-list-checkbox',
    //   badgeCount: badgeCounters.feed
    // },
    {
      label: t('topTabs.matches'),
      value: '/main/connections/matches',
      icon: 'account-heart-outline',
      badgeCount: badgeCounters.matches
    },
    {
      label: t('topTabs.likesReceived'),
      value: '/main/connections/likesReceived',
      icon: 'bullseye-arrow',
      badgeCount: badgeCounters.likesReceived
    },
    {
      label: t('topTabs.likes'),
      value: '/main/connections/likes',
      icon: 'heart-outline'
    },
    {
      label: t('topTabs.dislikes'),
      value: '/main/connections/dislikes',
      icon: 'heart-off-outline'
    }
  ];

  const handleOptionChange = (value: string) => {
    setCurrentRoute(value);
    router.replace(value);
  };
  return (
    <NavBar
      variant="top"
      value={currentRoute}
      options={routes}
      onChange={(value: string) => handleOptionChange(value)}
      className="px-4 pt-4"
    />
  );
};
export default TopBar;
