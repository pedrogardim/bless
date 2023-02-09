import React, { useState, useEffect } from 'react';
import { View, ImageBackground, Dimensions } from 'react-native';

import { useTheme } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ProgressCircle from 'react-native-progress/Circle';

import styles from './styles';

const AdCard = ({ data, setIsSwiperBlocked, isFocused }) => {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { image } = data;

  const [progress, setProgress] = useState(0);
  const [timer, setTimer] = useState(null);

  const blockingDuration = 8;

  const cardHeight =
    Dimensions.get('window').height -
    (64 + 35 + 40 + 48 + insets.top + insets.bottom);

  useEffect(() => {
    if (isFocused) {
      setIsSwiperBlocked(true);
      const t = setInterval(() => {
        setProgress(prev => prev + 100 / 60 / blockingDuration);
      }, 100 / 60);
      setTimer(t);
    }
  }, [isFocused, setIsSwiperBlocked]);

  useEffect(() => {
    if (progress >= 100 || !isFocused) {
      setIsSwiperBlocked(false);
      clearInterval(timer);
    }
  }, [progress, setIsSwiperBlocked, timer, isFocused]);

  //((buttons height + total margin) + Swiper total margin + header height + inset)

  return (
    <View style={[styles.card, { height: cardHeight }]}>
      <ImageBackground source={{ uri: image }} style={styles.news_image_style}>
        {/* <LinearGradient
          colors={['transparent', 'transparent', 'rgba(0,0,0,0.5)']}
          style={styles.gradientOverlay}
        /> */}
        {progress < 100 && (
          <ProgressCircle
            size={36}
            color={colors.primary}
            progress={progress / 100}
            style={styles.progress}
            thickness={6}
            borderWidth={0}
          />
        )}
      </ImageBackground>
    </View>
  );
};

export default AdCard;
