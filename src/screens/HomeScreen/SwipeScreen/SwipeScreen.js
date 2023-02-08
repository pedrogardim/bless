import React, { useEffect, useRef, useState } from 'react';
import { View, Text } from 'react-native';
import DeckSwiper from 'react-native-deck-swiper';
import { useSelector, useDispatch } from 'react-redux';
import * as Linking from 'expo-linking';

import { getCards } from '../../../store/cardsSlice';

import {
  UserCard,
  AdCard,
  SwipeScreenButtons,
  UserDetailsModal,
  NewMatchModal,
  NoCardsScreen,
} from '@ui/components';

import useSwipeCard from './useSwipeCard';
import swipeOverlays from './swipeOverlays';
import styles from './styles';

const SwipeScreen = ({ navigation, mainNavigation, mainRoute }) => {
  const dispatch = useDispatch();
  const { appUser } = useSelector(state => state.appUser);
  const { cards } = useSelector(state => state.cards);

  const swiperRef = useRef(null);
  const [isSwiperBlocked, setIsSwiperBlocked] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [newMatchId, setNewMatchId] = useState(null);
  const [showUserDetailModal, setShowUserDetailModal] = useState(false);
  const [showMatchScreen, setShowMatchScreen] = useState(false);
  const [swiperCardIndex, setSwiperCardIndex] = useState(0);

  const isAdCard = cards.items[swiperCardIndex]?.adCard;

  const { onSwipedLeft, onSwipedRight, onSwipedTop } = useSwipeCard(isAdCard);

  const onSwipedHandler = index => {
    setSwiperCardIndex(index + 1);
  };

  const onTapCardHandler = cardNumber => {
    if (isAdCard) {
      //DUMMY AD LINK
      Linking.openURL('https://impd.org.br');
    } else {
      setSelectedUser(cards.items[cardNumber]);
      setShowUserDetailModal(true);
    }
  };

  const onSwipedTopHandler = async cardNumber => {
    const returnedMatchId = await onSwipedTop(cardNumber);
    //if (returnedMatchId) {
    setSelectedUser(cards.items[cardNumber]);
    setNewMatchId(returnedMatchId);
    setShowMatchScreen(true);
    //}
  };

  const onSwipedRightHandler = async cardNumber => {
    const returnedMatchId = await onSwipedRight(cardNumber);
    if (returnedMatchId) {
      setSelectedUser(cards.items[cardNumber]);
      setNewMatchId(returnedMatchId);
      setShowMatchScreen(true);
    }
  };

  const onSwipedLeftHandler = cardNumber => {
    onSwipedLeft(cardNumber);
  };

  useEffect(() => {
    dispatch(getCards(appUser));
  }, [appUser, dispatch]);

  useEffect(() => {
    const { userData, matchId } = mainRoute?.params || {};
    if (!matchId || !userData) {
      return;
    }
    setSelectedUser(userData);
    setNewMatchId(matchId);
    setShowMatchScreen(true);
    mainNavigation.setParams({ matchId: null, userData: null });
  }, [mainRoute.params, mainNavigation]);

  if (cards.loading) {
    return <Text>Loading</Text>;
  }

  if (cards.items.length === 0) {
    return <NoCardsScreen />;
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
              isFocused={swiperRef.current?.state?.firstCardIndex === index}
            />
          ) : (
            <UserCard data={data} />
          )
        }
        cardIndex={0}
        backgroundColor="white"
        stackSize={3}
        infinite={false}
        showSecondCard={true}
        animateOverlayLabelsOpacity={true}
        containerStyle={styles.swiperContainer}
        cardVerticalMargin={20}
        cardStyle={styles.card}
        onTapCard={onTapCardHandler}
        onSwipedRight={onSwipedRightHandler}
        onSwipedTop={onSwipedTopHandler}
        onSwipedLeft={onSwipedLeftHandler}
        onSwiped={onSwipedHandler}
        swipeBackCard={true}
        overlayLabels={swipeOverlays}
      />
      <SwipeScreenButtons
        swiperRef={swiperRef}
        isSwiperBlocked={isSwiperBlocked}
        isAdCard={isAdCard}
      />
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
          mainNavigation.navigate('Chat', { matchId: newMatchId });
          // Todo: implementar naveghação direto ao chat (mainNavigation),
          // atualmente retornando erro ao enviar primera mensagem
          // mainNavigation.navigate('Chat', newMatchId);
        }}
      />
    </View>
  );
};
export default SwipeScreen;
