import { Dimensions } from 'react-native';

const { height } = Dimensions.get('window');
const imageSize = height * 0.14;
const photoIconSize = imageSize * 0.27;

export default {
  container: {
    justifyContent: 'center',
    flex: 0.45,
    marginBottom: 48,
    width: '100%',
  },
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
    alignSelf: 'center',
    minWidth: '80%',
  },
};
