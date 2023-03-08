import React from 'react';
import { View, ImageBackground } from 'react-native';
import { useTheme, IconButton } from 'react-native-paper';
import {
  TwilioVideoLocalView,
  TwilioVideoParticipantView,
} from 'react-native-twilio-video-webrtc';

import styles from './styles';

const VideoCallScreen = ({
  userData,
  videoTracks,
  onEndCall,
  onSwitchCamera,
  onDisableCamera,
  onMicMute,
  isLocalAudioEnabled,
  isLocalCamEnabled,
  isRemoteCamEnabled,
}) => {
  const { colors } = useTheme();

  console.log(userData.name, videoTracks, videoTracks);

  const pictureURL = userData.profileImage;
  return (
    <View style={styles.container}>
      {isRemoteCamEnabled &&
        Array.from(videoTracks, ([trackSid, trackIdentifier]) => {
          return (
            <>
              <TwilioVideoParticipantView
                style={styles.remoteStreamContainer}
                key={trackSid}
                trackIdentifier={trackIdentifier}
              />
              {isLocalCamEnabled && (
                <TwilioVideoLocalView
                  enabled={true}
                  style={styles.localStreamContainer}
                />
              )}
            </>
          );
        })}
      {!isRemoteCamEnabled && (
        <>
          <ImageBackground
            source={{ uri: pictureURL }}
            resizeMode="cover"
            style={styles.remoteThumbContainer}
            imageStyle={styles.remoteThumb}
          />
          {isLocalCamEnabled && (
            <TwilioVideoLocalView
              enabled={true}
              style={styles.localStreamContainer}
            />
          )}
        </>
      )}

      <View style={styles.videoCallButtonsContainer}>
        <View style={styles.videoCallButtonsBackground} />
        <IconButton
          icon="phone-hangup"
          mode="contained"
          iconColor={colors.background}
          containerColor={colors.primary}
          size={36}
          onPress={onEndCall}
        />
        <IconButton
          icon={isLocalAudioEnabled ? 'microphone' : 'microphone-off'}
          iconColor={colors.background}
          size={36}
          onPress={onMicMute}
        />
        <IconButton
          icon={isLocalCamEnabled ? 'video' : 'video-off'}
          iconColor={colors.background}
          size={36}
          onPress={onDisableCamera}
        />
        <IconButton
          icon="camera-flip-outline"
          iconColor={colors.background}
          size={36}
          onPress={onSwitchCamera}
        />
      </View>
    </View>
  );
};

export default VideoCallScreen;
