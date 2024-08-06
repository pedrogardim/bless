import {
  Easing,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  withTiming
} from 'react-native-reanimated';

const useActionBarScroll = () => {
  const scrollPosition = useSharedValue(0);
  const isScrolling = useSharedValue(false);
  const translateYButtonBar = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: event => {
      if (scrollPosition.value > event.contentOffset.y && isScrolling.value) {
        translateYButtonBar.value = 0;
      } else if (
        scrollPosition.value < event.contentOffset.y &&
        isScrolling.value
      ) {
        translateYButtonBar.value = 150;
      }
      scrollPosition.value = event.contentOffset.y;
    },
    onBeginDrag: e => {
      isScrolling.value = true;
    },
    onEndDrag: e => {
      isScrolling.value = false;
    }
  });

  const actionBarStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: withTiming(translateYButtonBar.value, {
            duration: 750,
            easing: Easing.inOut(Easing.ease)
          })
        }
      ]
    };
  });

  return { scrollHandler, actionBarStyle };
};

export default useActionBarScroll;
