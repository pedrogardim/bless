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
    backgroundColor: 'white',
    height: '100%',
  },
  gradientOverlay: {
    position: 'absolute',
    height: '100%',
    width: '100%',
  },
  ctaButton: { marginBottom: 16, alignSelf: 'center' },
  progress: { position: 'absolute', top: 8, right: 8 },
});
