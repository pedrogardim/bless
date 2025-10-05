import React, { useState, useEffect, MutableRefObject } from "react";
import { View, ViewProps } from "react-native";
import Swiper from "react-native-deck-swiper";

import SwipeScreenButton, { SwipeScreenButtonProps } from "./SwipeScreenButton";
import type { Recommendation } from "../../../../../types/recommendation/type";
import { theme } from "../../../../../tailwind.config";

type SwipeType = "dislike" | "like" | "superlike" | "undo";

interface SwipeScreenButtonsProps extends ViewProps {
  swiperRef?: MutableRefObject<Swiper<Recommendation> | null>;
  swipePosition?: MutableRefObject<number[]>;
  isSwiperBlocked?: boolean;
  isAdCard?: boolean;
  variant?: SwipeScreenButtonProps["variant"];
  onUndo?: () => void;
  actions: Record<SwipeType, () => void>;
  disabledActions?: Record<SwipeType, boolean>;
  isSwiper: boolean;
}

const SwipeScreenButtons = ({
  isSwiperBlocked,
  isAdCard,
  swipePosition,
  variant = "outlined",
  isSwiper,
  actions,
  disabledActions = {
    like: false,
    dislike: false,
    superlike: false,
    undo: false,
  },
  style,
}: SwipeScreenButtonsProps) => {
  const colors = theme?.extend?.colors;
  const [buttonsBlocked, setButtonsBlocked] = useState(false);
  const [buttonsFill, setButtonsFill] = useState([0, 0]);

  useEffect(() => {
    if (buttonsBlocked) setTimeout(() => setButtonsBlocked(false), 350);
  }, [buttonsBlocked]);

  useEffect(() => {
    if (!isSwiper) return;
    const animInterval = setInterval(
      () => swipePosition?.current && setButtonsFill(swipePosition.current),
      //60fps
      1000 / 60
    );
    return () => {
      clearInterval(animInterval);
    };
  }, [swipePosition]);

  const handleButtonPress = (action: SwipeType) => {
    if (isSwiper && (buttonsBlocked || isSwiperBlocked)) return;
    actions[action]();
  };

  return (
    <View className="flex-row items-center justify-evenly w-full" style={style}>
      {!isAdCard && (
        <>
          {isSwiper && (
            <SwipeScreenButton
              onPress={() => handleButtonPress("undo")}
              icon="arrow-u-left-top"
              color={colors.info.dark}
              variant={variant}
              disabled={disabledActions["undo"]}
              // size={23}
            />
          )}
          <SwipeScreenButton
            onPress={() => handleButtonPress("dislike")}
            icon="close-thick"
            color={colors.danger.DEFAULT}
            intensity={buttonsFill[0]}
            variant={variant}
            disabled={disabledActions["dislike"]}
          />
          <SwipeScreenButton
            onPress={() => handleButtonPress("like")}
            icon="heart"
            color={colors.success.DEFAULT}
            intensity={buttonsFill[1]}
            variant={variant}
            disabled={disabledActions["like"]}
          />
          <SwipeScreenButton
            onPress={() => handleButtonPress("superlike")}
            icon="lightning-bolt"
            color={colors.info.DEFAULT}
            variant={variant}
            disabled={disabledActions["superlike"]}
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
