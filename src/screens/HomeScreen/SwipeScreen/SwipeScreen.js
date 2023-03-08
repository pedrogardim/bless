import React, { useEffect, useRef, useState } from 'react';
import { openURL } from 'expo-linking';
import { View } from 'react-native';
import DeckSwiper from 'react-native-deck-swiper';
import { useSelector, useDispatch } from 'react-redux';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { getCards } from '@store/cardsSlice';
import { getButtonsFill } from '../../../utils/swipeUtils';

import {
  UserCard,
  AdCard,
  SwipeScreenButtons,
  UserDetailsModal,
  NoCardsScreen,
  SwipeLimitScreen,
  Spinner,
} from '@ui/components';

import useSwipeCard from '@hooks/useSwipeCard';
import swipeOverlays from './swipeOverlays';
import styles from './styles';

const SwipeScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { appUser } = useSelector(state => state.appUser);
  const { cards } = useSelector(state => state.cards);
  const { appStatus } = useSelector(state => state.appStatus);
  const { bottom } = useSafeAreaInsets();

  const swiperRef = useRef(null);
  const swipePosition = useRef([0, 0]);
  const [isSwiperBlocked, setIsSwiperBlocked] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showUserDetailModal, setShowUserDetailModal] = useState(false);
  const [cardHeight, setCardHeight] = useState(0);
  const [buttonsBlocked, setButtonsBlocked] = useState(false);

  const {
    onSwipedLeft,
    onSwipedRight,
    onSwipedTop,
    onSwiped,
    onUndo,
    swiperCardIndex,
    isAdCard,
  } = useSwipeCard({ setButtonsBlocked, swipePosition, swiperRef });

  const onCTATap = () => {
    openURL(cards.items[swiperCardIndex].linkUrl);
  };

  const onTapCardHandler = cardNumber => {
    if (!isAdCard) {
      setSelectedUser(cards.items[cardNumber]);
      setShowUserDetailModal(true);
    }
  };

  const onSwiping = x => {
    swipePosition.current = getButtonsFill(x);
  };

  const onSwipedAborted = () => {
    swipePosition.current = [0, 0];
  };

  useEffect(() => {
    if (appStatus.tokenExpired) {
      navigation.navigate('Login');
      return;
    }
    if (!appUser._id) {
      navigation.navigate('Login');
      return;
    } else if ('showMe' in appUser.preferences) {
      dispatch(getCards(appUser));
    }
  }, [appStatus.tokenExpired, appUser, navigation, dispatch]);

  if (cards.loading) {
    return <Spinner />;
  }

  if (appStatus.swipesLeft <= 0) {
    return <SwipeLimitScreen />;
  }

  if (cards.items.length === 0) {
    return <NoCardsScreen />;
  }

  //Olhar Confluence
  if (cardHeight === 0) {
    return (
      <View
        style={styles.container}
        onLayout={e => setCardHeight(e.nativeEvent.layout.height - 16 - bottom)}
      >
        <Spinner />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <DeckSwiper
        ref={swiperRef}
        animateCardOpacity={true}
        horizontalSwipe={!isSwiperBlocked}
        verticalSwipe={false}
        cards={cards.items}
        renderCard={(data, index) =>
          data.adCard ? (
            <AdCard
              data={data}
              setIsSwiperBlocked={setIsSwiperBlocked}
              isFocused={swiperCardIndex === index}
            />
          ) : (
            <UserCard data={data} />
          )
        }
        backgroundColor="white"
        stackSize={3}
        infinite={false}
        showSecondCard={true}
        animateOverlayLabelsOpacity={true}
        containerStyle={styles.swiperContainer}
        cardVerticalMargin={8}
        cardHorizontalMargin={8}
        cardStyle={{ ...styles.card, height: cardHeight }}
        onTapCard={onTapCardHandler}
        onSwipedRight={onSwipedRight}
        onSwipedTop={onSwipedTop}
        onSwipedLeft={onSwipedLeft}
        onSwiping={onSwiping}
        onSwiped={onSwiped}
        onSwipedAborted={onSwipedAborted}
        swipeBackCard={true}
        overlayLabels={swipeOverlays}
      />

      <SwipeScreenButtons
        swiperRef={swiperRef}
        isAdCard={isAdCard}
        swipePosition={swipePosition}
        onCTATap={onCTATap}
        triggerUndo={onUndo}
        isSwiperBlocked={isSwiperBlocked}
        buttonsBlocked={buttonsBlocked}
        setButtonsBlocked={setButtonsBlocked}
      />
      <UserDetailsModal
        isVisible={showUserDetailModal}
        user={selectedUser}
        onClose={() => setShowUserDetailModal(false)}
        onReported={() => swiperRef.current.swipeLeft()}
      />
    </View>
  );
};
export default SwipeScreen;
