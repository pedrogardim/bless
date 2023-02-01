import React, { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';

import { useSelector, useDispatch } from 'react-redux';

import Swiper from 'react-native-deck-swiper';

import styles from './styles';
import {
  UserCard,
  SwipeScreenButtons,
  UserDetailsModal,
  NewMatchModal,
} from '@ui/components';

import DUMMY_DATA from './DUMMY_USERS';
import swipeOverlays from './swipeOverlays';

const SwipeScreen = () => {
  const { appUser } = useSelector(state => state.appUser);
  const dispatch = useDispatch();
  const swiperRef = useRef(null);

  const [openedUser, setOpenedUser] = useState(null);
  const [newMatchedUser, setNewMatchedUser] = useState(null);

  const onTapCard = index => setOpenedUser(index);

  const closeDetails = () => setOpenedUser(null);
  const onSwipedTop = index => setNewMatchedUser(DUMMY_DATA[index]);

  useEffect(() => {
    console.log('SwipeScreen >> appUser', appUser);
  }, [appUser]);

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
