import React, { useEffect } from 'react';
import { View, ImageBackground } from 'react-native';

import { useTheme } from 'react-native-paper';
//@ts-ignore
import ProgressCircle from 'react-native-progress/Circle';

import styles from './styles';
import { useDispatch } from 'react-redux';
import { triggerAdCardBlock } from '@store/cardsSlice';
import { useSelector } from 'react-redux';

type AdCardProps = {
  data: {
    imageUrl: string;
  };
  isFocused: boolean;
};

const AdCard = ({ data, isFocused }: AdCardProps) => {
  const dispatch = useDispatch();
  const { adTimerProgress } = useSelector(state => state.cards);
  const { colors } = useTheme();
  const { imageUrl } = data;

  useEffect(() => {
    if (isFocused) {
      dispatch(triggerAdCardBlock());
    }
  }, [isFocused, dispatch]);

  return (
    <View style={styles.card}>
      <ImageBackground source={{ uri: imageUrl }} style={styles.adCardContent}>
        <View style={styles.btnOverlay} />
        {adTimerProgress < 100 && (
          <ProgressCircle
            size={36}
            color={colors.primary}
            progress={adTimerProgress / 100}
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
