import React, { useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { useRouter } from 'expo-router';
import DeckSwiper from 'react-native-deck-swiper';
import UserCard from '../UserCard/UserCard';

import useSwipeCard from 'modules/relation/application/useSwipeCard';

import { getButtonsFill } from 'utils/swipeUtils';

import SwipeScreenButtons from './partials/SwipeScreenButtons';

export const CardDeck = () => {
  const router = useRouter();
  const isBlockedByAd = false; // TODO

  const { recommendations, isLoading, sortMode, firstTimeFetched } =
    useSelector(state => state.recommendations);
  ///
  const swiperRef = useRef(null);
  const swipePosition = useRef([0, 0]);
  const [buttonsBlocked, setButtonsBlocked] = useState(false);
  ///

  const {
    onSwipedLeft,
    onSwipedRight,
    onSwipedTop,
    // onSwiped,
    onUndo,
    swiperCardIndex,
    isAdCard,
    isTutorialCard
  } = useSwipeCard({ setButtonsBlocked, swipePosition, swiperRef });

  const onCTATap = () => {
    // if (cards.items[swiperCardIndex].type === 'paywall') {
    //   dispatch(openPayWallModalModal());
    // } else {
    //   openURL(cards.items[swiperCardIndex].linkUrl);
    // }
  };

  const onTapCardHandler = (cardNumber: number) => {
    router.push({
      pathname: '/modal/userprofile',
      params: {
        userProfileId: recommendations[cardNumber]._id,
        screen: 'discover'
      }
    });
    return;
    if (!isAdCard && cards.items[cardNumber].name) {
      setSelectedUser(cards.items[cardNumber]);
      setShowUserDetailModal(true);
    }
  };

  const onSwiping = (x: number) => {
    swipePosition.current = getButtonsFill(x);
  };

  const onSwiped = () => {
    swipePosition.current = [0, 0];
  };

  const onSwipedAborted = () => {
    swipePosition.current = [0, 0];
  };

  return (
    <>
      <DeckSwiper
        ref={swiperRef}
        animateCardOpacity={true}
        horizontalSwipe={!isBlockedByAd}
        verticalSwipe={false}
        // cards={cards.items}
        containerStyle={{
          flex: 1,
          padding: 8,
          paddingBottom: 0,
          backgroundColor: 'transparent',
          height: '100%'
        }}
        cardStyle={{
          flex: 1,
          padding: 8,
          paddingBottom: 0,
          height: '100%'
        }}
        cards={recommendations}
        renderCard={
          data => (
            // data.tutorialCard ? (
            //   <TutorialCard index={index} />
            // ) : data.adCard ? (
            //   <AdCard data={data} isFocused={swiperCardIndex === index} />
            // ) : (
            //   <View className="border border-blue-500 flex-1" />
            <UserCard data={data} />
          )
          // )
        }
        stackSize={4}
        infinite={false}
        showSecondCard={true}
        animateOverlayLabelsOpacity={true}
        cardVerticalMargin={0}
        cardHorizontalMargin={0}
        onTapCard={onTapCardHandler}
        // onSwipedRight={onSwipedRight}
        // onSwipedTop={onSwipedTop}
        // onSwipedLeft={onSwipedLeft}
        onSwiping={onSwiping}
        onSwiped={onSwiped}
        onSwipedAborted={onSwipedAborted}
        swipeBackCard={true}
        // overlayLabels={swipeOverlays}
        cardIndex={swiperCardIndex}
      />
      <SwipeScreenButtons
        swipePosition={swipePosition}
        swiperRef={swiperRef}
        isSwiperBlocked={false}
        isAdCard={isAdCard}
      />
    </>
  );
};

export default CardDeck;
