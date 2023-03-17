import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  titleContainer: {
    width: '100%',
    height: 32,
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    flexDirection: 'row',
    marginBottom: 10,
    paddingHorizontal: 6,
  },
  title: {
    fontSize: 14,
    fontWeight: '500',
  },
  sectionContainer: {
    width: '100%',
    backgroundColor: 'white',
    borderRadius: 16,
    marginBottom: 8,
  },
  compact: {
    marginBottom: 4,
  },
  compactTitle: {
    marginBottom: 4,
    height: 24,
  },
});
