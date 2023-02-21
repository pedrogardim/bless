import React, { useState, useEffect } from 'react';
import { View } from 'react-native';
import { useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import SwipeScreenButton from './SwipeScreenButton';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import styles from './styles';

interface SwipeScreenButtonsProps {
  swiperRef: React.MutableRefObject<any>;
  swipePosition: React.MutableRefObject<number[]>;
  isSwiperBlocked: boolean;
  isAdCard: boolean;
  onCTATap: () => void;
}

const SwipeScreenButtons = ({
  swiperRef,
  isSwiperBlocked,
  isAdCard,
  swipePosition,
  onCTATap,
}: SwipeScreenButtonsProps) => {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const { colors } = useTheme();
  const [buttonsBlocked, setButtonsBlocked] = useState(false);
  const [buttonsFill, setButtonsFill] = useState([0, 0, 0]);

  useEffect(() => {
    if (buttonsBlocked) {
      setTimeout(() => setButtonsBlocked(false), 350);
    }
  }, [buttonsBlocked]);

  useEffect(() => {
    const animInterval = setInterval(
      () => setButtonsFill(swipePosition.current),
      //60fps
      1000 / 60,
    );
    return () => {
      clearInterval(animInterval);
    };
  }, [swipePosition]);

  const handleButtonPress = (action: string) => {
    if (action === 'openAd') {
      onCTATap();
    }
    if (buttonsBlocked || isSwiperBlocked) {
      return;
    }
    if (!isAdCard) {
      swiperRef.current[action]();
      setButtonsBlocked(true);
    } else {
      if (action === 'skipAd') {
        swiperRef.current.swipeLeft();
      }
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
            intensity={buttonsFill[0]}
          />
          <SwipeScreenButton
            onPress={() => handleButtonPress('swipeTop')}
            icon="star"
            color="#3c94dc"
            size={48}
            intensity={buttonsFill[1]}
          />
          <SwipeScreenButton
            onPress={() => handleButtonPress('swipeRight')}
            icon="heart"
            color="#44d48c"
            intensity={buttonsFill[2]}
          />
        </>
      )}
      {isAdCard && (
        <>
          <SwipeScreenButton
            onPress={() => handleButtonPress('openAd')}
            text={t('ui.open')}
            color={colors.primary}
            intensity={0}
          />
          {!isSwiperBlocked && (
            <SwipeScreenButton
              onPress={() => handleButtonPress('skipAd')}
              icon="arrow-right"
              color={colors.primary}
              disabled={isSwiperBlocked}
              intensity={0}
            />
          )}
        </>
      )}
    </View>
  );
};

export default SwipeScreenButtons;
