import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  bottomTabBarContainer: {
    flexDirection: 'row',
    marginTop: 25,
    marginBottom: 10,
    height: 64,
    alignSelf: 'stretch',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginHorizontal: 40,
  },
  buttonContainer: {
    backgroundColor: 'white',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#ddd',
    overflow: 'hidden',
  },
  buttonBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    width: '100%',
  },
  icon: {
    margin: 16,
  },
  adButtonContainer: { justifyContent: 'flex-end' },
});
