import React, { useEffect, useRef, useState } from 'react';
import { View, Text } from 'react-native';
import Swiper from 'react-native-deck-swiper';

import {
  UserCard,
  SwipeScreenButtons,
  UserDetailsModal,
  NewMatchModal,
} from '@ui/components';

import { useSelector, useDispatch } from 'react-redux';
import { getCards } from '../../../store/cardsSlice';

import useSwipeCard from './useSwipeCard';

import swipeOverlays from './swipeOverlays';
import styles from './styles';

import mockUser from './mockUser.json';

const SwipeScreen = () => {
  const { appUser } = useSelector(state => state.appUser);
  const { cards } = useSelector(state => state.cards);
  const { onSwipedLeft, onSwipedRight, onSwipedTop } = useSwipeCard(appUser);
  const dispatch = useDispatch();

  const swiperRef = useRef(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showUserDetailModal, setShowUserDetailModal] = useState(false);
  const [showMatchScreen, setShowMatchScreen] = useState(false);

  const onTapCardHandler = cardNumber => {
    setSelectedUser(cards.items[cardNumber]);
    setShowUserDetailModal(true);
  };

  const onSwipedTopHandler = async cardNumber => {
    const isMatch = await onSwipedTop(cards.items[cardNumber]);
    if (isMatch) {
      setSelectedUser(cards.items[cardNumber]);
      setShowMatchScreen(true);
    }
  };

  const onSwipedTopRightHandler = async cardNumber => {
    const isMatch = await onSwipedRight(cards.items[cardNumber]);
    if (isMatch) {
      setSelectedUser(cards.items[cardNumber]);
      setShowMatchScreen(true);
    }
  };

  const onSwipedTopLeftHandler = cardNumber => {
    onSwipedLeft(cards.items[cardNumber]);
  };

  useEffect(() => {
    dispatch(getCards(appUser));
  }, [appUser, dispatch]);

  if (cards.loading) {
    return <Text>Loading</Text>;
  }

  if (cards.itemsCount === 0) {
    return <Text>No cards :(</Text>;
  }

  return (
    <View style={styles.container}>
      <Swiper
        ref={swiperRef}
        animateCardOpacity={true}
        // horizontalSwipe={!isBlocked}
        // verticalSwipe={!isBlocked}
        cards={cards.items}
        renderCard={data => <UserCard data={data} />}
        cardIndex={0}
        backgroundColor="white"
        stackSize={4}
        infinite={true}
        showSecondCard={true}
        animateOverlayLabelsOpacity={true}
        containerStyle={styles.swiperContainer}
        cardVerticalMargin={20}
        cardStyle={{ maxHeight: '100%' }}
        onTapCard={onTapCardHandler}
        onSwipedRight={onSwipedTopLeftHandler}
        onSwipedTop={onSwipedTopHandler}
        onSwipedLeft={onSwipedTopLeftHandler}
        // onSwipedAll={onSwipedAll}
        swipeBackCard={true}
        overlayLabels={swipeOverlays}
      />
      <SwipeScreenButtons swiperRef={swiperRef} />
      <UserDetailsModal
        isVisible={showUserDetailModal}
        user={selectedUser}
        onClose={() => setShowUserDetailModal(false)}
      />
      <NewMatchModal
        isVisible={showMatchScreen}
        user={selectedUser}
        onClose={() => setShowMatchScreen(false)}
        onSendMessage={() => {}}
      />
    </View>
  );
};
export default SwipeScreen;
