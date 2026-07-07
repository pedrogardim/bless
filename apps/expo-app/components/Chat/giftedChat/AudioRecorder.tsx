import React, { useState, useEffect } from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { useRouter } from 'expo-router';
import { Audio } from 'expo-av';
import { ButtonIcon, Text } from 'uikit';

//@ts-ignore
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import classNames from 'classnames';
import { isUserGold } from 'utils/planUtils';
import { useTranslation } from 'react-i18next';
import { useCurrentUser } from 'modules/user/useCurrentUser';

export interface AudioRecorderProps {
    onRecorded: (uri: string | null) => void;
    isRecording: boolean;
    setIsRecording: React.Dispatch<React.SetStateAction<boolean>>;
}

const AudioRecorder: React.FC<AudioRecorderProps> = ({
    isRecording,
    setIsRecording,
    onRecorded
}) => {
    const router = useRouter();
    const { t } = useTranslation();

    const appUser = useCurrentUser();
    const [recording, setRecording] = useState<Audio.Recording | null>(null);
    const [duration, setDuration] = useState<string>('00:00');

    useEffect(() => {
        let timer: NodeJS.Timeout | undefined;
        const startDate = new Date();
        setDuration('00:00');
        if (recording) {
            timer = setInterval(() => {
                let date = new Date(new Date().getTime() - startDate.getTime())
                    .toISOString()
                    .slice(14, 19);
                setDuration(date);
            }, 1000);
        }
        return () => {
            clearInterval(timer);
        };
    }, [recording]);

    useEffect(() => {
        Audio.setAudioModeAsync({
            allowsRecordingIOS: true,
            playsInSilentModeIOS: true
        });
    }, []);

    const startRecording = async () => {
        if (!isUserGold(appUser)) {
            router.push({
                pathname: '/modal/paywall',
                params: {
                    title: t('chat.sendAudioFreeModal.title')
                }
            });
            return;
        }
        try {
            setIsRecording(true);
            await Audio.requestPermissionsAsync();
            await Audio.setAudioModeAsync({
                allowsRecordingIOS: true,
                playsInSilentModeIOS: true
            });

            const { recording: rec } = await Audio.Recording.createAsync(
                Audio.RecordingOptionsPresets.HIGH_QUALITY
            );
            setRecording(rec);
        } catch (err) {
            setRecording(null);
            setIsRecording(false);
        }
    };

    const sendRecording = async () => {
        setIsRecording(false);
        await (recording as Audio.Recording).stopAndUnloadAsync();
        await Audio.setAudioModeAsync({
            allowsRecordingIOS: false
        });
        const uri = (recording as Audio.Recording).getURI();
        setRecording(null);
        onRecorded(uri);
    };

    const cancelRecording = async () => {
        setIsRecording(false);
        await (recording as Audio.Recording).stopAndUnloadAsync();
        await Audio.setAudioModeAsync({
            allowsRecordingIOS: false
        });
        setRecording(null);
    };

    return (
        <View
            className={classNames(
                isRecording &&
                'absolute w-full h-full top-0 px-2 flex-row items-center justify-between bg-primary rounded-full flex-1 ml-1',
                !isRecording && 'mr-2'
            )}
        >
            {!isRecording && (
                <ButtonIcon
                    icon="microphone"
                    onPress={startRecording}
                    className="px-1"
                />
            )}
            {isRecording && (
                <>
                    <Pressable onPress={cancelRecording}>
                        <Icon name="close" size={28} color={'white'} />
                    </Pressable>
                    <Text size="h5" className="text-white">
                        {duration}
                    </Text>
                    <Pressable onPress={sendRecording}>
                        <Icon name="send-circle" size={32} color={'white'} />
                    </Pressable>
                </>
            )}
        </View>
    );
};

export default AudioRecorder;
