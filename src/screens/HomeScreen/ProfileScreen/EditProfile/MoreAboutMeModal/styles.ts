import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
  },
  buttonContainer: {
    alignItems: 'center',
    textAlignVertical: 'top',
    paddingVertical: 12,
    flexDirection: 'row',
    paddingHorizontal: 16,
    minHeight: 50,
    justifyContent: 'space-between',
    width: '100%',
  },
  buttonText: {
    fontSize: 14,
    height: '100%',
    flex: 1,
    fontWeight: '500',
  },
  icon: {
    margin: 4,
  },
  backButton: {
    marginHorizontal: 16,
    marginVertical: 8,
    height: 32,
    width: 32,
  },
});
