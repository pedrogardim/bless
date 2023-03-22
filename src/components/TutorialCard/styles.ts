import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  card: {
    width: '100%',
    borderRadius: 16,
    overflow: 'hidden',
    flex: 1,
    backgroundColor: 'black',
  },
  tutorialContent: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
    height: '100%',
    paddingHorizontal: 32,
  },
  gradientOverlay: {
    position: 'absolute',
    height: '100%',
    width: '100%',
  },
  progress: { position: 'absolute', top: 8, right: 8 },
  tutorialText: {
    fontSize: 18,
    color: 'white',
    textAlign: 'center',
    marginVertical: 16,
  },
  displayButton: {
    height: 48,
    width: 48,
    borderWidth: 1,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
