import React, { useEffect, useState, useCallback } from 'react';
import { View } from 'react-native';
import { IconButton, useTheme, Text } from 'react-native-paper';
import { Audio } from 'expo-av';
import { useSelector, useDispatch } from 'react-redux';
import { MessageAudioProps, IMessage } from 'react-native-gifted-chat';
import { Slider } from '@miblanchard/react-native-slider';

import { setCurrentlyPlaying } from '@store/messagesSlice';

import styles from './styles';
import { Spinner } from '@components/index';

interface AudioPlayerProps extends MessageAudioProps<IMessage> {}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ currentMessage }) => {
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [audioDuration, setAudioDuration] = useState<number>(0);
  const { colors } = useTheme();
  const { currentlyPlaying } = useSelector(state => state.messages);
  const { appUser } = useSelector(state => state.appUser);
  const dispatch = useDispatch();

  const isSender = currentMessage?.user._id === appUser._id;

  const loadSound = useCallback(async () => {
    if (!currentMessage?.audio) {
      return;
    }

    setIsLoading(true);

    const { sound: newSound } = await Audio.Sound.createAsync(
      {
        uri: currentMessage?.audio,
      },
      { progressUpdateIntervalMillis: 20 },
      playback => {
        setAudioDuration(playback.durationMillis);
        if (playback.didJustFinish) {
          newSound.stopAsync();
          setIsPlaying(false);
          dispatch(setCurrentlyPlaying(null));
        }
        let prog = playback.didJustFinish
          ? 0
          : playback.positionMillis / playback.durationMillis;
        setProgress(prog);
      },
    );

    setSound(newSound);
    setIsLoading(false);
  }, [currentMessage, dispatch]);

  const onPlaySound = () => {
    dispatch(setCurrentlyPlaying(currentMessage?._id));
    sound?.playAsync();
    setIsPlaying(true);
  };

  const onPauseSound = useCallback(() => {
    sound?.pauseAsync();
    setIsPlaying(false);
  }, [sound]);

  const onSliderChange = (value: number[]) => {
    if (isPlaying) {
      onPauseSound();
    }
    setProgress(value[0]);
  };

  const onSliderChangeCompleted = (value: number[]) => {
    sound?.setStatusAsync({
      positionMillis: value[0] * audioDuration,
    });
  };

  useEffect(() => {
    loadSound();
  }, [loadSound]);

  useEffect(() => {
    //reset
    if (currentlyPlaying !== currentMessage?._id && isPlaying) {
      sound?.stopAsync();
      setIsPlaying(false);
    }
  }, [currentlyPlaying, sound, currentMessage?._id, onPauseSound, isPlaying]);

  return (
    <View style={styles.audioPlayerContainer}>
      {isLoading ? (
        <Spinner
          style={styles.loadingSpinner}
          size={24}
          thickness={2.5}
          color={colors.onSurfaceVariant}
        />
      ) : (
        <IconButton
          icon={isPlaying ? 'pause' : 'play'}
          onPress={isPlaying ? onPauseSound : onPlaySound}
        />
      )}
      <Slider
        maximumTrackTintColor={colors.outline}
        minimumValue={0}
        maximumValue={1}
        thumbTintColor={colors.primary}
        minimumTrackTintColor={colors.primary}
        containerStyle={styles.slider}
        value={progress}
        onSlidingComplete={onSliderChangeCompleted}
        onValueChange={onSliderChange}
      />
      <Text
        style={{
          color: colors.tertiary,
          ...styles.durationText,
          ...(isSender && styles.durationTextWhenSender),
        }}
      >
        {audioDuration
          ? new Date(progress ? audioDuration * progress : audioDuration)
              .toISOString()
              .slice(14, 19)
          : '--:--'}
      </Text>
    </View>
  );
};

export default AudioPlayer;
