import { Platform } from 'react-native';
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    height: '100%',
    width: '100%',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#000000',
  },
  remoteThumbContainer: {
    height: 170,
    width: 170,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: '65%',
  },
  remoteThumb: {
    borderRadius: 85,
  },

  gradientOverlay: {
    top: 0,
    left: 0,
    position: 'absolute',
    height: '100%',
    width: '100%',
    backgroundColor: 'black',
    opacity: 0.55,
  },
  headerContainer: {
    padding: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },
  localStreamContainer: {
    width: '30%',
    height: '22%',
    position: 'absolute',
    right: '5%',
    bottom: '20%',
    zIndex: 2,
    elevation: Platform.OS === 'android' ? 20 : 0,
  },
  remoteStreamContainer: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    left: 0,
    top: 0,
    zIndex: 1,
    elevation: Platform.OS === 'android' ? 10 : 0,
  },
  headerText: {
    fontSize: 16,
    color: '#D0D4DD',
  },
  receiverName: {
    fontSize: 36,
    marginVertical: 12,
    color: '#ffff',
    textAlign: 'center',
  },
  buttonsContainer: {
    width: '80%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  videoCallButtonsContainer: {
    position: 'absolute',
    bottom: '7%',
    width: '80%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    zIndex: 3,
  },
  videoCallButtonsBackground: {
    position: 'absolute',
    top: '-8%',
    left: '-5%',
    width: '110%',
    height: '116%',
    backgroundColor: '#000000',
    opacity: 0.2,
    borderRadius: 20,
  },
});
