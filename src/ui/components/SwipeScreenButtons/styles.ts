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
  button_container: {
    padding: 15,
    backgroundColor: 'white',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#ddd',
    overflow: 'hidden',
  },
  adButtonContainer: { justifyContent: 'flex-end' },
});
