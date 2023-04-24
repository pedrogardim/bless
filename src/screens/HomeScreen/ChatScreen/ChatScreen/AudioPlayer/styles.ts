import { StyleSheet } from 'react-native';

import { Dimensions } from 'react-native';

const vw = Dimensions.get('window').width * 100;

export default StyleSheet.create({
  audioPlayerContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 8,
    width: 250,
    maxWidth: 80 * vw,
  },
  slider: {
    flex: 1,
  },
  loadingSpinner: { position: 'relative', height: 40, width: 40, margin: 6 },
  durationText: { position: 'absolute', bottom: -2, right: 8, fontSize: 10 },
  durationTextWhenSender: { left: 64, color: 'white' },
});
