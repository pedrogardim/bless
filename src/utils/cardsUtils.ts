import { Dimensions, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const useGetCardHeight = () => {
  const { top, bottom } = useSafeAreaInsets();

  //Android bottom nav bar height. Will be 0 for IOS
  const bottomNavBarH =
    Dimensions.get('screen').height -
    Dimensions.get('window').height -
    (StatusBar.currentHeight || 0);

  // Tab header = 48px
  // Vertical margin = 8 * 2 = 16px;

  return (
    Dimensions.get('screen').height - (16 + 48 + top + bottom + bottomNavBarH)
  );
};
