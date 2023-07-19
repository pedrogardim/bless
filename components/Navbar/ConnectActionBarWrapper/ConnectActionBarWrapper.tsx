import { FC, ReactNode } from 'react';
import useEnergy from '@hooks/useEnergy';
import { saveRelation } from '@store/cardsSlice';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { View } from 'react-native';
import { useDispatch } from 'react-redux';
import { ConnectButton } from 'uikit/actions';

import Animated, {
  Easing,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

interface ConnectButtonBarProps {
  userId: string;
  itemId: string;
  children: ReactNode;
}

const ConnectActionBarWrapper: FC<ConnectButtonBarProps> = ({
  userId,
  itemId,
  children,
}) => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { updateEnergy } = useEnergy();
  const dispatch = useDispatch();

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
    },
  });

  const actionBar = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: withTiming(translateYButtonBar.value, {
            duration: 750,
            easing: Easing.inOut(Easing.ease),
          }),
        },
      ],
    };
  });

  return (
    <>
      <Animated.ScrollView
        scrollEventThrottle={16}
        onScroll={scrollHandler}
        className="bg-background"
      >
        {children}
      </Animated.ScrollView>
      <Animated.View
        className="absolute bottom-0 w-full p-4 rounded-t-[30px] bg-gray-2-60"
        style={[actionBar]}
      >
        <View className="flex-row items-center justify-center gap-x-6">
          <ConnectButton
            type="dislike"
            onPress={() => {
              //TODO: implementar link e logica correta na integração
              updateEnergy('dislike');
              dispatch(saveRelation(userId, itemId, 'dislike'));
              router.back();
            }}
          />
          <ConnectButton
            type="like"
            size="large"
            onPress={() => {
              //TODO: implementar link e logica correta na integração
              updateEnergy('like');
              dispatch(saveRelation(userId, itemId, 'like'));
              router.back();
            }}
          />
          <ConnectButton
            type="instant"
            onPress={() => {
              //TODO: implementar link e logica correta na integração
              router.push('/modal/paywall');
            }}
          />
        </View>
      </Animated.View>
    </>
  );
};

export default ConnectActionBarWrapper;
