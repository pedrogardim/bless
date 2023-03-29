import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { View } from 'react-native';
import { useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import SwipeScreenButton from './SwipeScreenButton';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import styles from './styles';
import { openPayWallModalModal } from '@store/appStatusSlice';

interface SwipeScreenButtonsProps {
  swiperRef: React.MutableRefObject<any>;
  swipePosition: React.MutableRefObject<number[]>;
  isAdCard: boolean;
  onCTATap: () => void;
  triggerUndo: () => void;
  isSwiperBlocked: boolean;
  buttonsBlocked: boolean;
  setButtonsBlocked: React.Dispatch<React.SetStateAction<boolean>>;
  tutorialIndex: number | null;
}

const SwipeScreenButtons = ({
  swiperRef,
  isAdCard,
  swipePosition,
  onCTATap,
  triggerUndo,
  isSwiperBlocked,
  buttonsBlocked,
  setButtonsBlocked,
  tutorialIndex,
}: SwipeScreenButtonsProps) => {
  const dispatch = useDispatch();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { appUser } = useSelector((state: any) => state.appUser);
  const [buttonsFill, setButtonsFill] = useState([0, 0]);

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
      if (tutorialIndex !== null) {
        swiperRef.current.swipeLeft();
        return;
      }
      if (
        (appUser.plan === 'free' || !appUser.plan) &&
        (action === 'undo' || action === 'swipeTop')
      ) {
        dispatch(openPayWallModalModal());
        return;
      }
      if (action === 'undo') {
        triggerUndo();
      } else {
        swiperRef.current[action]();
        setButtonsBlocked(true);
      }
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
            onPress={() => handleButtonPress('undo')}
            icon="arrow-u-left-top"
            color="#ea7efc"
            intensity={tutorialIndex === 3 ? 0.5 : 0}
            blocked={buttonsBlocked}
            size={48}
          />
          <SwipeScreenButton
            onPress={() => handleButtonPress('swipeLeft')}
            icon="close"
            color="#e8315b"
            intensity={buttonsFill[0] + (tutorialIndex === 0 ? 0.5 : 0)}
            blocked={buttonsBlocked}
          />

          <SwipeScreenButton
            onPress={() => handleButtonPress('swipeRight')}
            icon="heart"
            color="#44d48c"
            intensity={buttonsFill[1] + (tutorialIndex === 1 ? 0.5 : 0)}
            blocked={buttonsBlocked}
          />
          <SwipeScreenButton
            onPress={() => handleButtonPress('swipeTop')}
            icon="star"
            color="#3c94dc"
            intensity={tutorialIndex === 3 ? 0.5 : 0}
            blocked={buttonsBlocked}
            size={48}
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
