import React, { useEffect, useState, useCallback } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Audio } from 'expo-av';
import { useSelector, useDispatch } from 'react-redux';
import { MessageAudioProps, IMessage } from 'react-native-gifted-chat';

import { setCurrentlyPlaying } from 'store/messagesSlice';
import { Spinner, Slider, Text, ButtonIcon } from 'uikit';
import classNames from 'classnames';
import { useCurrentUser } from 'modules/user/useCurrentUser';

interface CustomAudioMessageProps extends MessageAudioProps<IMessage> { }

const CustomAudioMessage: React.FC<CustomAudioMessageProps> = ({
    currentMessage
}) => {
    const [sound, setSound] = useState<Audio.Sound | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [isPlaying, setIsPlaying] = useState<boolean>(false);
    const [progress, setProgress] = useState<number>(0);
    const [audioDuration, setAudioDuration] = useState<number>(0);

    const currentlyPlaying = useSelector(state => state.messages.currentlyPlaying);
    const appUser = useCurrentUser();
    const dispatch = useDispatch();

    const isSender = currentMessage?.user._id === appUser._id;

    const loadSound = useCallback(async () => {
        if (!currentMessage?.audio) {
            return;
        }

        setIsLoading(true);

        const { sound: newSound } = await Audio.Sound.createAsync(
            {
                uri: currentMessage?.audio
            },
            { progressUpdateIntervalMillis: 150 },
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
            }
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

    const onSliderChange = (value: number) => {
        if (isPlaying) {
            onPauseSound();
        }
        setProgress(value);
    };

    const onSliderChangeCompleted = (value: number) => {
        sound?.setStatusAsync({
            positionMillis: value * audioDuration
        });
    };

    useEffect(() => {
        loadSound();
    }, [loadSound]);

    useEffect(() => {
        return () => {
            if (sound?._loaded) {
                sound.stopAsync();
                setIsPlaying(false);
                setProgress(0);
            }
        };
    }, [sound]);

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
                    //   style={styles.loadingSpinner}
                    size={24}
                    showBackground={false}
                    thickness={2.5}
                />
            ) : (
                <ButtonIcon
                    icon={isPlaying ? 'pause' : 'play'}
                    onPress={isPlaying ? onPauseSound : onPlaySound}
                />
            )}
            <Slider
                min={0}
                max={1}
                compact
                // style={styles.slider}
                value={progress}
                onChangeCompleted={onSliderChangeCompleted}
                onChange={onSliderChange}
                className="flex-1"
            />
            <Text
                className={classNames(
                    'absolute -bottom-[14] right-2 text-[10px]',
                    isSender && 'left-16 text-white'
                )}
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

const styles = StyleSheet.create({
    audioPlayerContainer: {
        alignItems: 'center',
        flexDirection: 'row',
        paddingHorizontal: 8,
        width: 250,
        maxWidth: 0.8 * Dimensions.get('window').width
    }
});

export default CustomAudioMessage;
