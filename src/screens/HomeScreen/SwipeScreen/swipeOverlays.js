import { View, Text, Dimensions } from 'react-native';

const SCREEN_HEIGHT = Dimensions.get('window').height;

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const styles = {
  overlayWrapper: {
    alignItems: 'flex-end',
    justifyContent: 'flex-start',
    marginTop: 16,
    opacity: 1,
  },
};

export default {
  left: {
    element: <Icon color="#E5566D" size={64} name="thumb-down" />,
    style: {
      wrapper: {
        ...styles.overlayWrapper,
        right: 30,
      },
    },
  },
  right: {
    element: <Icon color="#4CCC93" size={64} name="thumb-up" />,
    style: {
      wrapper: {
        ...styles.overlayWrapper,
        alignItems: 'flex-start',
        marginLeft: 30,
      },
    },
  },
};
