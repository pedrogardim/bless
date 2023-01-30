import { Dimensions } from 'react-native';

const { height } = Dimensions.get('window');
const imageSize = height * 0.14;
const photoIconSize = imageSize * 0.27;

export default {
  MainContainer: {
    flex: 1,
  },
  safeAreaContainer: {
    flex: 1,
  },
  body: {
    width: '100%',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  profilePicContainer: {
    flex: 0.4,
    marginTop: 32,
  },
  buttonsContainer: {
    flex: 0.15,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
  },
  premiumContainer: {
    flex: 0.45,
    marginBottom: 48,
    alignItems: 'center',
  },

  photoView: {
    top: Platform.OS === 'ios' ? '4%' : '1%',
    width: 146,
    height: 146,
    borderRadius: 73,
    backgroundColor: 'grey',
    overflow: 'hidden',
    alignSelf: 'center',
  },
  profilePictureContainer: {
    marginTop: 30,
  },
  nameView: {
    width: '100%',
    marginTop: -10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  optionView: {
    width: '100%',
    paddingHorizontal: 36,
    flexDirection: 'row',
    height: '100%',
    justifyContent: 'space-between',
  },

  iconView: {
    flex: 0.2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textView: {
    flex: 0.8,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  textLabel: {
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  buttonContainer: {
    height: '100%',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'tomato',
    height: 48,
    borderRadius: 48,
    marginBottom: 8,
  },
  buttonIcon: {
    width: 24,
    height: 24,
    tintColor: 'white',
  },
  logoutView: {
    width: '92%',
    marginTop: 20,
    marginBottom: 50,
    marginHorizontal: 12,
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'gray',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageBlock: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  imageContainer: {
    height: imageSize,
    width: imageSize,
    borderRadius: imageSize,
    shadowColor: '#006',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    overflow: 'hidden',
  },
  editButton: {
    opacity: 0.8,
    zIndex: 2,
    marginTop: imageSize * 0.75,
    marginLeft: -imageSize * 0.25,
  },
  swipeContainer: { borderWidth: 1, borderColor: 'green', maxHeight: 168 },
  slide: {
    padding: 16,
    width: '100%',
    flex: 1,
    paddingTop: 32,
  },
  slideTitleContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  slideIcon: {
    width: 20,
    height: 20,
    tintColor: 'tomato',
    marginHorizontal: 8,
  },
  slideText: {
    textAlign: 'center',
  },
  activeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    margin: 3,
  },
  upgradeButton: {
    width: '100%',
  },
};
