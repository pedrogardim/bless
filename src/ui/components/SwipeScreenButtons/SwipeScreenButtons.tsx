import React, { useState, useEffect } from 'react';
import { View } from 'react-native';
import { useTheme } from 'react-native-paper';
import SwipeScreenButton from './SwipeScreenButton';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import styles from './styles';

interface SwipeScreenButtonsProps {
  swiperRef: React.MutableRefObject<any>;
  isSwiperBlocked: boolean;
  isAdCard: boolean;
}

const SwipeScreenButtons = ({
  swiperRef,
  isSwiperBlocked,
  isAdCard,
}: SwipeScreenButtonsProps) => {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const [buttonsBlocked, setButtonsBlocked] = useState(false);

  useEffect(() => {
    // console.log('buttonsBlocked', buttonsBlocked);
    // let timer;
    if (buttonsBlocked) {
      setTimeout(() => {
        setButtonsBlocked(false);
      }, 350);
    }
    // return () => {
    //   clearTimeout(timer);
    // };
  }, [buttonsBlocked]);

  const onDislikePress = () => {
    if (buttonsBlocked) {
      console.log('Oops! Blocked');
      return;
    }
    // console.log('action');
    !buttonsBlocked &&
      !isAdCard &&
      !isSwiperBlocked &&
      swiperRef.current.swipeLeft();
    setButtonsBlocked(true);
  };

  const onSuperLikePress = () => {
    if (buttonsBlocked) {
      // console.log('Oops! Blocked');
      return;
    }
    // console.log('action');
    !buttonsBlocked &&
      !isAdCard &&
      !isSwiperBlocked &&
      swiperRef.current.swipeTop();
    setButtonsBlocked(true);
  };

  const onLikePress = () => {
    if (buttonsBlocked) {
      // console.log('Oops! Blocked');
      return;
    }
    // console.log('action');
    !buttonsBlocked && !isSwiperBlocked && swiperRef.current.swipeRight();
    setButtonsBlocked(true);
  };

  return (
    <View
      style={[
        styles.bottomTabBarContainer,
        isAdCard && styles.adButtonContainer,
        { bottom: insets.bottom + 10 },
      ]}
    >
      {!isAdCard && (
        <>
          <SwipeScreenButton
            onPress={onDislikePress}
            icon="close"
            color="#e8315b"
          />
          <SwipeScreenButton
            onPress={onSuperLikePress}
            icon="star"
            color="#3c94dc"
            size={23}
          />
          <SwipeScreenButton
            onPress={onLikePress}
            icon="heart"
            color="#44d48c"
          />
        </>
      )}
      {isAdCard && (
        <SwipeScreenButton
          onPress={onLikePress}
          icon="arrow-right"
          color={colors.primary}
          disabled={isSwiperBlocked}
        />
      )}
    </View>
  );
};

export default SwipeScreenButtons;
