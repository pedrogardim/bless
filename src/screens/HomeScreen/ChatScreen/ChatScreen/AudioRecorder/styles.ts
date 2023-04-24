import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  openedAudioRecorder: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    top: 0,
    paddingHorizontal: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  closedAudioRecorder: {
    marginRight: 8,
  },
  timerText: {
    color: 'white',
  },
});
