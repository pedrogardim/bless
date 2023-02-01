import React, { useEffect, useRef, useState } from 'react';
import { View, Text } from 'react-native';
import Swiper from 'react-native-deck-swiper';
<<<<<<< HEAD

import styles from './styles';
import {
  UserCard,
  SwipeScreenButtons,
  UserDetailsModal,
  NewMatchModal,
} from '@ui/components';
=======
import { UserCard, SwipeScreenButtons, UserDetailsModal } from '@ui/components';
>>>>>>> 820c13e (in progress)

import { useSelector, useDispatch } from 'react-redux';
import { getCards } from '../../../store/cardsSlice';

import swipeOverlays from './swipeOverlays';
import styles from './styles';

import DUMMY_DATA from './DUMMY_USERS';

const SwipeScreen = () => {
  const { appUser } = useSelector(state => state.appUser);
  const { cards } = useSelector(state => state.cards);
  const dispatch = useDispatch();

  const swiperRef = useRef(null);
  const [openedUser, setOpenedUser] = useState(null);
<<<<<<< HEAD
  const [newMatchedUser, setNewMatchedUser] = useState(null);

=======
>>>>>>> 820c13e (in progress)
  const onTapCard = index => setOpenedUser(index);
  const closeDetails = () => setOpenedUser(null);
  const onSwipedTop = index => setNewMatchedUser(DUMMY_DATA[index]);

  useEffect(() => {
    console.log('SwipeScreen 2 >> appUser', appUser);
    dispatch(getCards(appUser));
  }, [appUser, dispatch]);

  if (cards.isLoading) {
    return <Text>Loading</Text>;
  }

  if (!cards.items) {
    return <Text>No cards :(</Text>;
  }

  return (
    <View style={styles.container}>
      <Swiper
        ref={swiperRef}
        animateCardOpacity={true}
        // horizontalSwipe={!isBlocked}
        // verticalSwipe={!isBlocked}
        cards={DUMMY_DATA}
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
        // onSwipedRight={onSwipedRight}
        onSwipedTop={onSwipedTop}
        // onSwipedLeft={onSwipedLeft}
        // onSwipedAll={onSwipedAll}
        swipeBackCard={true}
        overlayLabels={swipeOverlays}
      />
      <SwipeScreenButtons swiperRef={swiperRef} />
      <UserDetailsModal
        user={DUMMY_DATA[openedUser]}
        closeDetails={closeDetails}
      />
      <NewMatchModal
        user={newMatchedUser}
        onDismiss={() => setNewMatchedUser(null)}
        onSendMessage={() => setNewMatchedUser(null)}
      />
    </View>
  );
};
export default SwipeScreen;
