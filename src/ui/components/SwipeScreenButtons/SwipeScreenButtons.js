import React, { useRef } from 'react';
import { View, TouchableWithoutFeedback, Animated, Easing } from 'react-native';
import { useTheme } from 'react-native-paper';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import styles from './styles';

const SwipeScreenButtons = ({ swiperRef, isSwiperBlocked, isAdCard }) => {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  const dislikeScaleValue = useRef(new Animated.Value(0));
  const superScaleValue = useRef(new Animated.Value(0));
  const likeScaleValue = useRef(new Animated.Value(0));

  const animParams = {
    toValue: 1,
    duration: 300,
    easing: Easing.easeOutBack,
    useNativeDriver: true,
  };

  const onDislikePress = () => {
    dislikeScaleValue.current.setValue(0);
    Animated.timing(dislikeScaleValue.current, animParams).start();
    swiperRef.current.swipeLeft();
  };

  const onSuperLikePress = () => {
    superScaleValue.current.setValue(0);
    Animated.timing(superScaleValue.current, animParams).start();
    swiperRef.current.swipeTop();
  };

  const onLikePress = () => {
    likeScaleValue.current.setValue(0);
    Animated.timing(likeScaleValue.current, animParams).start();
    swiperRef.current.swipeRight();
  };

  const getButtonStyle = value => {
    const scale = value.current.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [1, 0.7, 1],
    });
    return {
      transform: [{ scale }],
    };
  };
  return (
    <View
      style={[
        styles.bottomTabBarContainer,
        isAdCard && { justifyContent: 'flex-end' },
        { bottom: insets.bottom + 10 },
      ]}>
      {!isAdCard && (
        <>
          <TouchableWithoutFeedback
            onPress={onDislikePress}
            disabled={isSwiperBlocked}>
            <Animated.View
              style={[
                styles.button_container,
                getButtonStyle(dislikeScaleValue),
              ]}>
              <Icon
                name="close"
                color={isSwiperBlocked ? 'darkgray' : '#e8315b'}
                size={33}
              />
            </Animated.View>
          </TouchableWithoutFeedback>
          <TouchableWithoutFeedback
            onPress={onSuperLikePress}
            disabled={isSwiperBlocked}>
            <Animated.View
              style={[
                styles.button_container,
                getButtonStyle(superScaleValue),
              ]}>
              <Icon
                name="star"
                color={isSwiperBlocked ? 'darkgray' : '#3c94dc'}
                size={23}
              />
            </Animated.View>
          </TouchableWithoutFeedback>
        </>
      )}
      <TouchableWithoutFeedback
        onPress={onLikePress}
        disabled={isSwiperBlocked}>
        <Animated.View
          style={[styles.button_container, getButtonStyle(likeScaleValue)]}>
          <Icon
            name={isAdCard ? 'arrow-right' : 'heart'}
            color={
              isSwiperBlocked
                ? 'darkgray'
                : isAdCard
                ? colors.primary
                : '#44d48c'
            }
            size={33}
          />
        </Animated.View>
      </TouchableWithoutFeedback>
    </View>
  );
};

// BottomTabBar.propTypes = {
//   containerStyle: PropTypes.any,
//   onBoostPressed: PropTypes.func,
//   onLikePressed: PropTypes.func,
//   onSuperLikePressed: PropTypes.func,
//   onDislikePressed: PropTypes.func,
//   onRewindPressed: PropTypes.func,
//   buttonContainerStyle: PropTypes.any,
// };

export default SwipeScreenButtons;
