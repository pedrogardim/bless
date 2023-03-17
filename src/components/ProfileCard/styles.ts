import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  profileButtonContainer: {
    height: 100,
    borderRadius: 16,
    marginVertical: 16,
    overflow: 'hidden',
  },
  profileButtonContent: {
    flex: 1,
  },
  profileButtonImg: {
    flex: 1,
    height: '100%',
    width: '100%',
    position: 'absolute',
  },
  profileButtonFrontLayer: {
    backgroundColor: '#00000050',
    flex: 1,
    padding: 8,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
  },
  title: {
    fontSize: 24,
    color: 'white',
    fontWeight: '500',
  },
  subtitle: {
    fontSize: 16,
    color: 'white',
    fontWeight: '500',
  },
  profileButtonTextCont: {
    flex: 1,
    height: '100%',
    justifyContent: 'center',
  },
  profileButtonIcon: {
    height: 20,
    width: 20,
    tintColor: 'white',
  },
});
