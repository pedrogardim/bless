import React, { useEffect, useRef, useState } from 'react';

import { View, Alert, SafeAreaView } from 'react-native';
import { openURL } from 'expo-linking';
import DeckSwiper from 'react-native-deck-swiper';
import { useTranslation } from 'react-i18next';
import { useSelector, useDispatch } from 'react-redux';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { getCards, loadTutorialCards } from '@store/cardsSlice';
import {
  setTutorialCompleted,
  openPayWallModalModal,
} from '@store/appStatusSlice';
import { getButtonsFill } from '@utils/swipeUtils';

import {
  UserCard,
  AdCard,
  SwipeScreenButtons,
  UserDetailsModal,
  NoCardsScreen,
  SwipeLimitScreen,
  Spinner,
} from '@components';

import useSwipeCard from '@hooks/useSwipeCard';
import swipeOverlays from './swipeOverlays';
import styles from './styles';
import { TutorialCard } from '@components';

const SwipeScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { appUser } = useSelector(state => state.appUser);
  const { cards, isBlockedByAd } = useSelector(state => state.cards);
  const { tokenExpired, tutorialCompleted, swipesLeft } = useSelector(
    state => state.appStatus.appStatus,
  );
  const { top } = useSafeAreaInsets();

  const swiperRef = useRef(null);
  const swipePosition = useRef([0, 0]);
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
    isTutorialCard,
  } = useSwipeCard({ setButtonsBlocked, swipePosition, swiperRef });

  const onCTATap = () => {
    if (cards.items[swiperCardIndex].type === 'paywall') {
      dispatch(openPayWallModalModal());
    } else {
      openURL(cards.items[swiperCardIndex].linkUrl);
    }
  };

  const onTapCardHandler = cardNumber => {
    if (!isAdCard && cards.items[cardNumber].name) {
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
    if (tokenExpired || !appUser._id) {
      navigation.navigate('Login');
      return;
    }
    if (!tutorialCompleted) {
      Alert.alert(t('tutorial.welcome'), t('tutorial.seeIntroduction'), [
        {
          text: t('tutorial.skip'),
          onPress: () => {
            dispatch(getCards(appUser));
            dispatch(setTutorialCompleted());
          },
        },
        {
          text: t('tutorial.seeTutorial'),
        },
      ]);
      dispatch(loadTutorialCards());
    } else if ('showMe' in appUser.preferences) {
      dispatch(getCards(appUser));
    }
  }, [tokenExpired, tutorialCompleted, t, appUser, navigation, dispatch]);

  if (cards.loading) {
    return <Spinner />;
  }

  if (swipesLeft <= 0 && !isAdCard) {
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
        onLayout={e => setCardHeight(e.nativeEvent.layout.height - 16 - top)}
      >
        <Spinner />
      </View>
    );
  }

  return (
    <>
      <SafeAreaView />
      <View style={styles.container}>
        <DeckSwiper
          ref={swiperRef}
          animateCardOpacity={true}
          horizontalSwipe={!isBlockedByAd}
          verticalSwipe={false}
          cards={cards.items}
          renderCard={(data, index) =>
            data.tutorialCard ? (
              <TutorialCard index={index} />
            ) : data.adCard ? (
              <AdCard data={data} isFocused={swiperCardIndex === index} />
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
          cardIndex={swiperCardIndex}
        />

        <SwipeScreenButtons
          swiperRef={swiperRef}
          isAdCard={isAdCard}
          swipePosition={swipePosition}
          onCTATap={onCTATap}
          triggerUndo={onUndo}
          buttonsBlocked={buttonsBlocked}
          setButtonsBlocked={setButtonsBlocked}
          tutorialIndex={isTutorialCard ? swiperCardIndex : null}
        />
        <UserDetailsModal
          isVisible={showUserDetailModal}
          user={selectedUser}
          onClose={() => setShowUserDetailModal(false)}
          onReported={() => swiperRef?.current?.swipeLeft()}
          isTutorialCard={isTutorialCard}
        />
      </View>
    </>
  );
};
export default SwipeScreen;
