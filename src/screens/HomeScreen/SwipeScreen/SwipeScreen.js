import React, { useEffect, useRef, useState } from 'react';
import { openURL } from 'expo-linking';
import { View, Text } from 'react-native';
import DeckSwiper from 'react-native-deck-swiper';
import { useSelector, useDispatch } from 'react-redux';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { getCards } from '@store/cardsSlice';
import { openNewMatchModal } from '@store/appStatusSlice';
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

import useSwipeCard from './useSwipeCard';
import swipeOverlays from './swipeOverlays';
import styles from './styles';

const SwipeScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { appUser } = useSelector(state => state.appUser);
  const { cards } = useSelector(state => state.cards);
  const { appStatus, swipeStatus } = useSelector(state => state.appStatus);
  const { bottom } = useSafeAreaInsets();

  const swiperRef = useRef(null);
  const swipePosition = useRef([0, 0, 0]);
  const [isSwiperBlocked, setIsSwiperBlocked] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showUserDetailModal, setShowUserDetailModal] = useState(false);
  const [swiperCardIndex, setSwiperCardIndex] = useState(0);
  const [cardHeight, setCardHeight] = useState(0);

  const isAdCard = !!cards.items[swiperCardIndex]?.adCard;

  const { onSwipedLeft, onSwipedRight, onSwipedTop } = useSwipeCard(isAdCard);

  const DUMMY_CARD_LINK = 'https://impd.org.br';

  const onCTATap = () => {
    openURL(DUMMY_CARD_LINK);
  };

  const openMatchModal = (matchId, cardNumber) =>
    dispatch(
      openNewMatchModal({
        userData: cards.items[cardNumber],
        matchId: matchId,
      }),
    );

  const onSwipedHandler = index => {
    setSwiperCardIndex(index + 1);
    swipePosition.current = [0, 0, 0];
  };

  const onTapCardHandler = cardNumber => {
    if (!isAdCard) {
      setSelectedUser(cards.items[cardNumber]);
      setShowUserDetailModal(true);
    }
  };

  const onSwipedTopHandler = async cardNumber => {
    const returnedMatchId = await onSwipedTop(cardNumber);
    if (isAdCard) {
      return;
    }
    openMatchModal(returnedMatchId, cardNumber);
  };

  const onSwipedRightHandler = async cardNumber => {
    const returnedMatchId = await onSwipedRight(cardNumber);
    if (returnedMatchId) {
      openMatchModal(returnedMatchId, cardNumber);
    }
  };

  const onSwiping = (x, y) => {
    swipePosition.current = getButtonsFill(x, y);
  };

  const onSwipedAborted = () => {
    swipePosition.current = [0, 0, 0];
  };

  const onSwipedLeftHandler = cardNumber => {
    onSwipedLeft(cardNumber);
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

  if (swipeStatus?.swipesLeft <= 0) {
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
        verticalSwipe={!isSwiperBlocked}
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
        onSwipedRight={onSwipedRightHandler}
        onSwipedTop={onSwipedTopHandler}
        onSwipedLeft={onSwipedLeftHandler}
        onSwiped={onSwipedHandler}
        onSwiping={onSwiping}
        onSwipedAborted={onSwipedAborted}
        swipeBackCard={true}
        overlayLabels={swipeOverlays}
      />

      <SwipeScreenButtons
        swiperRef={swiperRef}
        isSwiperBlocked={isSwiperBlocked}
        isAdCard={isAdCard}
        swipePosition={swipePosition}
        onCTATap={onCTATap}
      />
      <UserDetailsModal
        isVisible={showUserDetailModal}
        user={selectedUser}
        onClose={() => setShowUserDetailModal(false)}
      />
    </View>
  );
};
export default SwipeScreen;
