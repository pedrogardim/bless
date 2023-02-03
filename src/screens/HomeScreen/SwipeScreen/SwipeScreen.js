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

const SwipeScreen = ({ navigation }) => {
  const { appUser } = useSelector(state => state.appUser);
  const { cards } = useSelector(state => state.cards);
  const { onSwipedLeft, onSwipedRight, onSwipedTop } = useSwipeCard(appUser);
  const dispatch = useDispatch();

  const swiperRef = useRef(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [newMatchId, setNewMatchId] = useState(null);
  const [showUserDetailModal, setShowUserDetailModal] = useState(false);
  const [showMatchScreen, setShowMatchScreen] = useState(false);

  const onTapCardHandler = cardNumber => {
    setSelectedUser(cards.items[cardNumber]);
    setShowUserDetailModal(true);
  };

  const onSwipedTopHandler = async cardNumber => {
    const returnedMatchId = await onSwipedTop(cards.items[cardNumber]);
    if (returnedMatchId) {
      setSelectedUser(cards.items[cardNumber]);
      setNewMatchId(returnedMatchId);
      setShowMatchScreen(true);
    }
  };

  const onSwipedTopRightHandler = async cardNumber => {
    const returnedMatchId = await onSwipedRight(cards.items[cardNumber]);
    if (returnedMatchId) {
      setSelectedUser(cards.items[cardNumber]);
      setNewMatchId(returnedMatchId);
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
        onSwipedRight={onSwipedTopRightHandler}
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
        onClickSendMessage={() => {
          setShowMatchScreen(false);
          navigation.navigate('Chat', newMatchId);
          // Todo: implementar naveghação direto ao chat (mainNavigation),
          // atualmente retornando erro ao enviar primera mensagem
          // mainNavigation.navigate('Chat', newMatchId);
        }}
      />
    </View>
  );
};
export default SwipeScreen;
