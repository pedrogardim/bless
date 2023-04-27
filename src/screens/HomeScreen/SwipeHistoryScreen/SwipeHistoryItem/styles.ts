import { StyleSheet, Dimensions } from 'react-native';

export default StyleSheet.create({
  card: {
    width: Dimensions.get('window').width / 3,
    aspectRatio: 1,
  },
  cardContent: {
    justifyContent: 'space-evenly',
    flexDirection: 'row',
    alignItems: 'flex-end',
    flex: 1,
  },
  cardButton: {
    overflow: 'hidden',
    flex: 1,
    height: '100%',
  },
  bgImage: {
    flex: 1,
    width: '100%',
  },
  name_style: {
    color: 'white',
  },
  gradientOverlay: {
    position: 'absolute',
    height: '100%',
    width: '100%',
    top: 0,
    left: 0,
  },
  swipeTypeIcon: {
    position: 'absolute',
    top: 4,
    right: 4,
  },
});
