import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  bottomTabBarContainer: {
    flexDirection: 'row',
    marginTop: 25,
    marginBottom: 20,
    alignSelf: 'stretch',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginHorizontal: 40,
  },
  buttonContainer: {
    height: 64,
    borderRadius: 999,
    borderColor: '#ddd',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    aspectRatio: 1,
    overflow: 'hidden',
  },
  buttonBackground: {
    borderRadius: 999,
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    width: '100%',
  },
  adButtonContainer: { justifyContent: 'space-between' },
});
