import React from 'react';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTranslation } from 'react-i18next';

export const useTabsConfig = isBlockedByAd => {
  const { colors } = useTheme();
  const { t } = useTranslation();

  return {
    all: {
      tabBarActiveTintColor: isBlockedByAd ? 'lightgray' : colors.primary,
      tabBarInactiveTintColor: isBlockedByAd ? 'lightgray' : 'gray',
      tabBarShowLabel: false,
      tabBarIndicatorStyle: { backgroundColor: colors.primary },
      swipeEnabled: false,
    },

    swipe: {
      tabBarIcon: ({ color }) => <Icon name="cards" color={color} size={26} />,
      headerShown: false,
    },
    chat: {
      tabBarIcon: ({ color }) => <Icon name="chat" color={color} size={26} />,
      title: t('tabs.myConexions'),
    },
    likes: {
      tabBarIcon: ({ color }) => <Icon name="heart" color={color} size={26} />,
      title: t('tabs.receivedLikes'),
    },
    historic: {
      tabBarIcon: ({ color }) => (
        <Icon name="history" color={color} size={26} />
      ),
      title: t('tabs.viewedPeople'),
    },
    profile: {
      tabBarIcon: ({ color }) => (
        <Icon name="account" color={color} size={26} />
      ),
      title: t('tabs.profile'),
      headerShown: false,
    },
  };
};
