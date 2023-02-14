import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  swiperContainer: {},
  slide: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  title: {
    textAlign: 'center',
    marginTop: 32,
    color: 'white',
  },
  text: {
    marginTop: 16,
    textAlign: 'center',
    color: 'white',
  },
  swiperDot: {
    backgroundColor: 'rgba(0,0,0,0.2)',
    width: 8,
    height: 8,
    borderRadius: 8,
    marginLeft: 4,
    marginRight: 4,
  },
  swiperActiveDot: {
    backgroundColor: 'white',
    width: 8,
    height: 8,
    borderRadius: 8,
    marginLeft: 4,
    marginRight: 4,
  },
  buttonsContainer: {
    height: '15%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    width: '90%',
  },
  buttonContinue: {
    flexDirection: 'row-reverse',
  },
  blessLogo: { height: 98 },
});
