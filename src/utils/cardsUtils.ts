import { Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const useGetCardHeight = () => {
  const insets = useSafeAreaInsets();
  //((buttons height + total margin) + Swiper total margin + header height + inset)

  return (
    Dimensions.get('window').height -
    (64 + 35 + 40 + 48 + insets.top + insets.bottom)
  );
};
