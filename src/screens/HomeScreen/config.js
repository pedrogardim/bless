import { useTheme } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export const getTabsConfig = () => {
  const theme = useTheme();

  return {
    all: {
      tabBarActiveTintColor: theme.colors.primary,
      tabBarInactiveTintColor: 'gray',
      tabBarShowLabel: false,
      tabBarIndicatorStyle: { backgroundColor: theme.colors.primary },
      swipeEnabled: false,
    },
    profile: {
      tabBarIcon: ({ color }) => (
        <Icon
          name="account"
          color={color}
          size={26}
        />
      ),
    },
    home: {
      tabBarIcon: ({ color }) => (
        <Icon
          name="cards"
          color={color}
          size={26}
        />
      ),
    },
    chat: {
      tabBarIcon: ({ color }) => (
        <Icon
          name="chat"
          color={color}
          size={26}
        />
      ),
    },
  };
};
