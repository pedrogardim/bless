import React, { useRef } from 'react';
import { View, TouchableWithoutFeedback, Animated, Easing } from 'react-native';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import styles from './styles';

const BottomTabBar = ({ swiperRef, isBlocked }) => {
  const insets = useSafeAreaInsets();

  const scaleValue2 = useRef(new Animated.Value(0));
  const scaleValue3 = useRef(new Animated.Value(0));
  const scaleValue4 = useRef(new Animated.Value(0));

  const onDislikePress = () => {
    scaleValue2.current.setValue(0);
    Animated.timing(scaleValue2.current, {
      toValue: 1,
      duration: 300,
      easing: Easing.easeOutBack,
      useNativeDriver: true,
    }).start(() => {});
    swiperRef.current.swipeLeft();
  };

  const onSuperLikePress = () => {
    scaleValue3.current.setValue(0);
    Animated.timing(scaleValue3.current, {
      toValue: 1,
      duration: 300,
      easing: Easing.easeOutBack,
      useNativeDriver: true,
    }).start(() => {});
    swiperRef.current.swipeTop();
  };

  const onLikePress = () => {
    scaleValue4.current.setValue(0);
    Animated.timing(scaleValue4.current, {
      toValue: 1,
      duration: 300,
      easing: Easing.easeOutBack,
      useNativeDriver: true,
    }).start(() => {});
    swiperRef.current.swipeRight();
  };

  const getCardStyle2 = () => {
    const scale = scaleValue2.current.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [1, 0.7, 1],
    });

    return {
      transform: [{ scale }],
    };
  };

  const getCardStyle3 = () => {
    const scale = scaleValue3.current.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [1, 0.7, 1],
    });

    return {
      transform: [{ scale }],
    };
  };

  const getCardStyle4 = () => {
    const scale = scaleValue4.current.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [1, 0.7, 1],
    });

    return {
      transform: [{ scale }],
    };
  };

  return (
    <View
      style={[styles.bottomTabBarContainer, { bottom: insets.bottom + 10 }]}>
      <View style={[styles.container]}>
        <TouchableWithoutFeedback onPress={onDislikePress} disabled={isBlocked}>
          <Animated.View style={[styles.button_container, getCardStyle2()]}>
            <Icon
              name="close"
              color={isBlocked ? 'darkgray' : '#e8315b'}
              size={33}
            />
          </Animated.View>
        </TouchableWithoutFeedback>
        <TouchableWithoutFeedback
          onPress={onSuperLikePress}
          disabled={isBlocked}>
          <Animated.View style={[styles.button_container, getCardStyle3()]}>
            <Icon
              name="star"
              color={isBlocked ? 'darkgray' : '#3c94dc'}
              size={23}
            />
          </Animated.View>
        </TouchableWithoutFeedback>
        <TouchableWithoutFeedback onPress={onLikePress} disabled={isBlocked}>
          <Animated.View style={[styles.button_container, getCardStyle4()]}>
            <Icon
              name="heart"
              color={isBlocked ? 'darkgray' : '#44d48c'}
              size={33}
            />
          </Animated.View>
        </TouchableWithoutFeedback>
      </View>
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

export default BottomTabBar;
