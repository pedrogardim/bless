import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  inputContainer: {
    justifyContent: 'flex-start',
    alignItems: 'center',
    textAlignVertical: 'top',
    paddingVertical: 6,
    flexDirection: 'row',
    paddingHorizontal: 16,
    minHeight: 42,
    width: '100%',
    borderRadius: 16,
  },
  placeholderTextColor: {
    color: '#e0e0e0',
  },
  text: {
    fontSize: 14,
    height: '100%',
    flex: 1,
    paddingVertical: 0,
  },
  multiline: {
    height: 'auto',
  },
  errorMessage: { fontSize: 10, marginLeft: 8 },
});
