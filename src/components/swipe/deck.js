import React, { useRef, useEffect, useState } from 'react'
import { View, Text, StyleSheet, Dimensions, Modal, Alert } from 'react-native'
import { useSelector } from 'react-redux'
import Swiper from 'react-native-deck-swiper'
import { useTranslations } from 'dopenative'
import TinderCard from './tinder_card'
import AdCard from './ad_card'
import BottomTabBar from './bottom_tab_bar'
import CardDetailsView from './CardDetailsView/CardDetailsView'

const SCREEN_HEIGHT = Dimensions.get('window').height
const SCREEN_WIDTH = Dimensions.get('window').width

const Deck = props => {
  const {
    data,
    setShowMode,
    onUndoSwipe,
    onSwipe,
    showMode,
    onAllCardsSwiped,
    // isPlanActive,
    setSubscriptionVisible,
    renderEmptyState,
    renderNewMatch,
    canUserSwipe,
  } = props

  const { localized } = useTranslations()
  const isPlanActive = useSelector(state => state.inAppPurchase.isPlanActive)

  const [isBlocked, setIsBlocked] = useState(false)

  const useSwiper = useRef(null)
  const hasActivePlan = useRef(false)
  const currentDeckIndex = useRef(0)

  useEffect(() => {
    hasActivePlan.current = isPlanActive
  }, [isPlanActive])

  const onDislikePressed = () => {
    useSwiper.current.swipeLeft()
  }

  const onSuperLikePressed = () => {
    useSwiper.current.swipeTop()
  }

  const onLikePressed = () => {
    useSwiper.current.swipeRight()
  }

  const handleSwipe = (type, index) => {
    const currentDeckItem = data[index]
    currentDeckIndex.current = index
    if (!data[index].adCard) {
      if (canUserSwipe || hasActivePlan.current) {
        onSwipe(type, currentDeckItem)
      } else {
        useSwiper.current.swipeBack()
        alertDailySwipeExceeded()
      }
    }
  }

  const onSwipedLeft = index => {
    handleSwipe('dislike', index)
  }

  const onSwipedRight = index => {
    handleSwipe('like', index)
  }

  const onSwipedTop = index => {
    handleSwipe('like', index)
  }

  const onSwipedAll = () => {
    onAllCardsSwiped()
  }

  const onTapCard = index => {
    currentDeckIndex.current = index
    !isBlocked && setShowMode(1)
  }

  const undoSwipe = () => {
    if (!hasActivePlan.current) {
      requestUpgrade()

      return
    }

    useSwiper.current.swipeBack(index => {
      const prevDeckItem = data[index - 1]

      currentDeckIndex.current = index
      onUndoSwipe(prevDeckItem)
    })
  }

  const requestUpgrade = () => {
    Alert.alert(
      localized('Upgrade account'),
      localized('Upgrade your account now to undo a swipe'),
      [
        {
          text: localized('Upgrade Now'),
          onPress: () => setSubscriptionVisible(true),
        },
        {
          text: localized('Cancel'),
        },
      ],
      { cancelable: true },
    )
  }

  const alertDailySwipeExceeded = () => {
    Alert.alert(
      localized('Daily swipes exceeded'),
      localized(
        'You have exceeded the daily swipes limit, upgrade your account now to enjoy unlimited swipes',
      ),
      [
        {
          text: localized('Upgrade Now'),
          onPress: () => setSubscriptionVisible(true),
        },
        {
          text: localized('Cancel'),
        },
      ],
      { cancelable: true },
    )
  }

  const onAdBlock = status => setIsBlocked(status)

  const renderCard = (item, index) => {
    if (item) {
      return item.adCard ? (
        <AdCard
          key={item.id}
          onAdBlock={onAdBlock}
          isFocused={currentDeckIndex.current + 1 === index}
          index={index}
        />
      ) : (
        <TinderCard
          key={item.id}
          user={item}
          setShowMode={setShowMode}
          undoSwipe={undoSwipe}
        />
      )
    }
  }

  const renderCardDetail = (item, isDone) => {
    return (
      item && (
        <CardDetailsView
          key={'CardDetail' + item.id}
          mainPictureURL={item.photos[0]}
          name={item.name}
          birthday={item.birthday}
          school={item.school}
          faithdescription={item.faithdescription}
          distance={item.distance}
          place={item.place}
          bio={item.bio}
          instagramPhotos={
            item?.photos?.length > 0 ? item.photos : [item.photos[0]]
          }
          setShowMode={setShowMode}
          onSwipeTop={onSuperLikePressed}
          onSwipeRight={onLikePressed}
          onSwipeLeft={onDislikePressed}
          isDone={isDone}
          bottomTabBar={true}
        />
      )
    )
  }

  const renderOverlayLabel = (label, color) => {
    return (
      <View style={[styles.overlayLabel, { borderColor: color }]}>
        <Text style={[styles.overlayLabelText, { color }]}>{label}</Text>
      </View>
    )
  }

  const renderBottomTabBar = (containerStyle, buttonContainerStyle) => {
    return (
      <View style={styles.bottomTabBarContainer}>
        <BottomTabBar
          isBlocked={isBlocked}
          onDislikePressed={onDislikePressed}
          onSuperLikePressed={onSuperLikePressed}
          onLikePressed={onLikePressed}
          containerStyle={containerStyle}
          buttonContainerStyle={buttonContainerStyle}
        />
      </View>
    )
  }

  const renderContent = () => {
    if (data.length === 0) {
      return <View style={styles.noMoreCards}>{renderEmptyState()}</View>
    }

    return (
      <>
        <Swiper
          ref={useSwiper}
          animateCardOpacity={true}
          containerStyle={styles.swiperContainer}
          horizontalSwipe={!isBlocked}
          verticalSwipe={!isBlocked}
          cards={data}
          renderCard={renderCard}
          cardIndex={0}
          backgroundColor="white"
          stackSize={2}
          infinite={false}
          showSecondCard={true}
          animateOverlayLabelsOpacity={true}
          onTapCard={onTapCard}
          onSwipedRight={onSwipedRight}
          onSwipedTop={onSwipedTop}
          onSwipedLeft={onSwipedLeft}
          onSwipedAll={onSwipedAll}
          swipeBackCard={true}
          overlayLabels={{
            left: {
              title: 'NOPE',
              element: renderOverlayLabel('NOPE', '#E5566D'),
              style: {
                wrapper: styles.overlayWrapper,
              },
            },
            right: {
              title: 'LIKE',
              element: renderOverlayLabel('LIKE', '#4CCC93'),
              style: {
                wrapper: {
                  ...styles.overlayWrapper,
                  alignItems: 'flex-start',
                  marginLeft: 30,
                },
              },
            },
          }}
        />
        {renderBottomTabBar()}
      </>
    )
  }

  return (
    <View style={styles.container}>
      {renderContent()}
      {showMode == 1 && data[currentDeckIndex.current] && (
        <Modal animationType={'slide'}>
          <View style={styles.cardDetailContainer}>
            <View style={styles.cardDetailL}>
              {renderCardDetail(data[currentDeckIndex.current])}
            </View>
          </View>
        </Modal>
      )}
      {showMode == 2 && (
        <Modal
          transparent={false}
          visible={showMode == 2 ? true : false}
          animationType={'slide'}>
          <View style={styles.newMatch}>{renderNewMatch()}</View>
        </Modal>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  overlayLabel: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    borderWidth: 2,
    borderRadius: 10,
  },
  overlayLabelText: {
    fontSize: 32,
    fontWeight: '800',
    padding: 10,
  },
  swiperContainer: {
    marginLeft: -20,
    marginTop: -Math.floor(SCREEN_HEIGHT * 0.06),
    backgroundColor: 'transparent',
  },
  overlayWrapper: {
    flexDirection: 'column',
    alignItems: 'flex-end',
    justifyContent: 'flex-start',
    marginTop: Math.floor(SCREEN_HEIGHT * 0.04),
  },
  cardDetailContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  cardDetailL: {
    // position: 'absolute',
    // bottom: 0,
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT * 0.95,
    // paddingBottom: size(100),
    backgroundColor: 'white',
  },
  bottomTabBarContainer: {
    // marginBottom: -8
    position: 'absolute',
    bottom: 0,
    width: '95%',
    alignSelf: 'center',
  },
  noMoreCards: {
    position: 'absolute',
    top: 0,
    bottom: 50,
    left: 0,
    right: 0,
    width: SCREEN_WIDTH,
  },
  newMatch: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    backgroundColor: 'white',
  },
})

export default Deck
