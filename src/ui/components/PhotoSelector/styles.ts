import { StyleSheet } from 'react-native';
export default StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 4,
  },
  item: {
    margin: 4,
    flex: 1,
    minWidth: '28%',
    backgroundColor: '#e0e0e0',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inactive: {
    opacity: 0.6,
  },
  itemImage: { width: '100%', height: '100%' },
  progressContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
    width: '100%',
    height: '100%',
  },
  errorMessage: { fontSize: 10, marginLeft: 8 },
});
