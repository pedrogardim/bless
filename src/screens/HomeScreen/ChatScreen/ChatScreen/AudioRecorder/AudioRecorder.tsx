import React, { useState, useEffect } from 'react';
import { View, Pressable } from 'react-native';
import { useTheme, Text } from 'react-native-paper';
import { Audio } from 'expo-av';

//@ts-ignore
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import styles from './styles';

interface AudioRecorderProps {
  onRecorded: (uri: string | null) => void;
  isRecording: boolean;
  setIsRecording: React.Dispatch<React.SetStateAction<boolean>>;
}

const AudioRecorder: React.FC<AudioRecorderProps> = ({
  isRecording,
  setIsRecording,
  onRecorded,
}) => {
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [duration, setDuration] = useState<string>('00:00');
  const { colors } = useTheme();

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
      playsInSilentModeIOS: true,
    });
  }, []);

  const startRecording = async () => {
    try {
      setIsRecording(true);
      await Audio.requestPermissionsAsync();
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording: rec } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY,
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
      allowsRecordingIOS: false,
    });
    const uri = (recording as Audio.Recording).getURI();
    setRecording(null);
    onRecorded(uri);
  };

  const cancelRecording = async () => {
    setIsRecording(false);
    await (recording as Audio.Recording).stopAndUnloadAsync();
    await Audio.setAudioModeAsync({
      allowsRecordingIOS: false,
    });
    setRecording(null);
  };

  return (
    <View
      style={
        isRecording
          ? { ...styles.openedAudioRecorder, backgroundColor: colors.primary }
          : styles.closedAudioRecorder
      }
    >
      {!isRecording && (
        <Pressable onPress={startRecording}>
          <Icon name="microphone" size={24} color={colors.primary} />
        </Pressable>
      )}
      {isRecording && (
        <>
          <Pressable onPress={cancelRecording}>
            <Icon name="close" size={28} color={'white'} />
          </Pressable>
          <Text variant="bodyLarge" style={styles.timerText}>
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
