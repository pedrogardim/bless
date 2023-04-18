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
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.2)',
  },
  btnOverlay: {
    position: 'absolute',
    height: 88,
    width: '100%',
    bottom: 0,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  progress: { position: 'absolute', top: 8, right: 8 },
});
