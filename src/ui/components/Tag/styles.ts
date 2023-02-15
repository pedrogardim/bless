import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  tagContainer: {
    height: 32,
    marginTop: 6,
    marginLeft: 6,
    borderColor: 'gray',
    borderRadius: 8,
    paddingHorizontal: 12,
    justifyContent: 'center',
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
  },
  tagText: { color: 'gray' },
  containerWithIcon: { paddingHorizontal: 8 },
  oulinedContainer: {
    backgroundColor: 'transparent',
    borderColor: 'white',
    borderWidth: 1,
  },
  icon: {
    marginRight: 8,
  },
  whiteText: {
    color: 'white',
  },
  compactContainer: {
    height: 28,
    marginTop: 4,
    marginLeft: 4,
  },
  compactText: {
    fontSize: 12,
  },
});
