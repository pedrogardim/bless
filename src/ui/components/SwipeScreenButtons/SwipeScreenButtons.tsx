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
    if (buttonsBlocked) {
      setTimeout(() => setButtonsBlocked(false), 350);
    }
  }, [buttonsBlocked]);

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
      style={[
        styles.bottomTabBarContainer,
        isAdCard && styles.adButtonContainer,
        { bottom: insets.bottom + 10 },
      ]}
    >
      {!isAdCard && (
        <>
          <SwipeScreenButton
            onPress={() => handleButtonPress('swipeLeft')}
            icon="close"
            color="#e8315b"
          />
          <SwipeScreenButton
            onPress={() => handleButtonPress('swipeTop')}
            icon="star"
            color="#3c94dc"
            size={23}
          />
          <SwipeScreenButton
            onPress={() => handleButtonPress('swipeRight')}
            icon="heart"
            color="#44d48c"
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
