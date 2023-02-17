import React, { useState, useEffect } from 'react';
import * as Linking from 'expo-linking';
import { View, ImageBackground } from 'react-native';
import { Button } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';

import { useTheme } from 'react-native-paper';
//@ts-ignore
import ProgressCircle from 'react-native-progress/Circle';
import { useGetCardHeight } from '../../../utils/cardsUtils';

import styles from './styles';
import { useTranslation } from 'react-i18next';

type AdCardProps = {
  data: {
    image: string;
  };
  isFocused: boolean;
  setIsSwiperBlocked: React.Dispatch<React.SetStateAction<boolean>>;
};

const AdCard = ({ data, setIsSwiperBlocked, isFocused }: AdCardProps) => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { image } = data;

  const [progress, setProgress] = useState(0);
  const [timer, setTimer] = useState<
    undefined | ReturnType<typeof setInterval>
  >();

  const DUMMY_CARD_LINK = 'https://impd.org.br';

  const onCTATap = () => {
    Linking.openURL(DUMMY_CARD_LINK);
  };

  const blockingDuration = 8;

  const cardHeight = useGetCardHeight();

  useEffect(() => {
    if (isFocused) {
      setIsSwiperBlocked(true);
      const interval = setInterval(() => {
        setProgress(prev => prev + 100 / 60 / blockingDuration);
      }, 100 / 60);
      setTimer(interval);
    }
  }, [isFocused, setIsSwiperBlocked]);

  useEffect(() => {
    if (progress >= 100 || !isFocused) {
      setIsSwiperBlocked(false);
      clearInterval(timer);
    }
  }, [progress, setIsSwiperBlocked, timer, isFocused]);

  return (
    <View style={[styles.card, { height: cardHeight }]}>
      <ImageBackground source={{ uri: image }} style={styles.adCardContent}>
        <LinearGradient
          colors={['transparent', 'transparent', 'rgba(0,0,0,0.5)']}
          style={styles.gradientOverlay}
        />
        <Button
          mode="outlined"
          onPress={onCTATap}
          style={styles.ctaButton}
          buttonColor="white"
        >
          {t('ui.open')}
        </Button>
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
