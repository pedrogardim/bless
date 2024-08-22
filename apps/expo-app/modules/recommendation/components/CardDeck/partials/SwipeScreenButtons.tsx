import React, { useState, useEffect, MutableRefObject } from 'react';
import { View } from 'react-native';
import Swiper from 'react-native-deck-swiper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import SwipeScreenButton from './SwipeScreenButton';
import type { Recommendation } from '@bless/types/recommendation/type';
import { theme } from '../../../../../tailwind.config';

type SwipeType = 'swipeLeft' | 'swipeRight' | 'swipeTop' | 'undo';

interface SwipeScreenButtonsProps {
  swiperRef: MutableRefObject<Swiper<Recommendation> | null>;
  swipePosition: MutableRefObject<number[]>;
  isSwiperBlocked: boolean;
  isAdCard: boolean;
  onUndo: () => void;
}

const SwipeScreenButtons = ({
  swiperRef,
  isSwiperBlocked,
  isAdCard,
  swipePosition,
  onUndo
}: SwipeScreenButtonsProps) => {
  const insets = useSafeAreaInsets();
  const colors = theme?.extend?.colors;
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

  const handleButtonPress = (action: SwipeType) => {
    if (buttonsBlocked || isSwiperBlocked || !swiperRef.current) return;
    if (action === 'undo') {
      onUndo();
      return;
    }
    if (!isAdCard) {
      swiperRef.current[action]();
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
            onPress={() => handleButtonPress('undo')}
            icon="arrow-u-left-top"
            color={colors.info.dark}
            // size={23}
          />
          <SwipeScreenButton
            onPress={() => handleButtonPress('swipeLeft')}
            icon="close-thick"
            color={colors.danger.DEFAULT}
            intensity={buttonsFill[0]}
          />
          <SwipeScreenButton
            onPress={() => handleButtonPress('swipeRight')}
            icon="heart"
            color={colors.success.DEFAULT}
            intensity={buttonsFill[1]}
          />
          <SwipeScreenButton
            onPress={() => handleButtonPress('swipeTop')}
            icon="lightning-bolt"
            color={colors.info.DEFAULT}
            // size={23}
          />
        </>
      )}
      {/* {isAdCard && (
        <SwipeScreenButton
          onPress={() => handleButtonPress('skipAd')}
          icon="arrow-right"
          color="#e8315b"
          disabled={isSwiperBlocked}
        />
      )} */}
    </View>
  );
};

export default SwipeScreenButtons;
