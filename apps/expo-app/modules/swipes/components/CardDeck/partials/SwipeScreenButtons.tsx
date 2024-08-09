import React, { useState, useEffect } from 'react';
import { View } from 'react-native';
import { useTheme } from 'react-native-paper';
import SwipeScreenButton from './SwipeScreenButton';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface SwipeScreenButtonsProps {
  swiperRef: React.MutableRefObject<any>;
  swipePosition: React.MutableRefObject<number[]>;
  isSwiperBlocked: boolean;
  isAdCard: boolean;
}

const SwipeScreenButtons = ({
  swiperRef,
  isSwiperBlocked,
  isAdCard,
  swipePosition
}: SwipeScreenButtonsProps) => {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const [buttonsBlocked, setButtonsBlocked] = useState(false);
  const [buttonsFill, setButtonsFill] = useState([0, 0]);

  useEffect(() => {
    if (buttonsBlocked) {
      setTimeout(() => setButtonsBlocked(false), 350);
    }
  }, [buttonsBlocked]);

  useEffect(() => {
    const animInterval = setInterval(
      () => setButtonsFill(swipePosition.current),
      //60fps
      1000 / 60
    );
    return () => {
      clearInterval(animInterval);
    };
  }, [swipePosition]);

  const handleButtonPress = (action: string) => {
    if (buttonsBlocked || isSwiperBlocked) {
      return;
    }
    if (!isAdCard) {
      swiperRef.current[action]();
      setButtonsBlocked(true);
    } else {
      swiperRef.current.swipeLeft();
    }
  };

  return (
    <View
      className="absolute bottom-0 flex-row items-center justify-evenly w-full pb-2"
      style={[{ bottom: insets.bottom + 10 }]}
    >
      {!isAdCard && (
        <>
          <SwipeScreenButton
            onPress={() => handleButtonPress('swipeLeft')}
            icon="close-thick"
            color="#e8315b"
            intensity={buttonsFill[0]}
          />
          <SwipeScreenButton
            onPress={() => handleButtonPress('swipeTop')}
            icon="lightning-bolt"
            color="#3c94dc"
            size={23}
          />
          <SwipeScreenButton
            onPress={() => handleButtonPress('swipeRight')}
            icon="heart"
            color="#44d48c"
            intensity={buttonsFill[1]}
          />
        </>
      )}
      {isAdCard && (
        <SwipeScreenButton
          onPress={() => handleButtonPress('skipAd')}
          icon="arrow-right"
          color={colors.primary}
          disabled={isSwiperBlocked}
        />
      )}
    </View>
  );
};

export default SwipeScreenButtons;
