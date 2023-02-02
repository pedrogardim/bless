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

import mockerUser from './mockUser.json';

const SwipeScreen = () => {
  const { appUser } = useSelector(state => state.appUser);
  const { cards } = useSelector(state => state.cards);
  const { onSwipedLeft, onSwipedRight, onSwipedTop } = useSwipeCard(appUser);
  const dispatch = useDispatch();

  const swiperRef = useRef(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showUserDetailModal, setShowUserDetailModal] = useState(false);
  const [showMatchScreen, setShowMatchScreen] = useState(false);

  const onTapCard = index => {
    setSelectedUser(index);
    setShowUserDetailModal(true);
  };

  const onSwipedTop_old = index => {
    setSelectedUser(index);
    setShowMatchScreen(true);
  };

  useEffect(() => {
    dispatch(getCards(mockerUser));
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
        onTapCard={onTapCard}
        onSwipedRight={onSwipedRight}
        onSwipedTop={cardNumber => onSwipedTop(cards.items[cardNumber])}
        onSwipedLeft={onSwipedLeft}
        // onSwipedAll={onSwipedAll}
        swipeBackCard={true}
        overlayLabels={swipeOverlays}
      />
      <SwipeScreenButtons swiperRef={swiperRef} />
      <UserDetailsModal
        isVisible={showUserDetailModal}
        user={cards.items[selectedUser]}
        onClose={() => setShowUserDetailModal(false)}
      />
      <NewMatchModal
        isVisible={showMatchScreen}
        user={cards.items[selectedUser]}
        onClose={() => setShowMatchScreen(false)}
        onSendMessage={() => {}}
      />
    </View>
  );
};
export default SwipeScreen;
