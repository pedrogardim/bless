import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  card: {
    width: '100%',
  },
  adCardContent: {
    flexDirection: 'column',
    justifyContent: 'flex-end',
    borderRadius: 15,
    overflow: 'hidden',
    height: '100%',
    paddingBottom: 64 + 24,
    backgroundColor: 'black',
  },
  gradientOverlay: {
    position: 'absolute',
    height: '100%',
    width: '100%',
  },
  progress: { position: 'absolute', top: 8, right: 8 },
});
