import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  formContainer: {
    alignItems: 'center',
    textAlignVertical: 'top',
    paddingVertical: 12,
    flexDirection: 'row',
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#e0e0e0',
    backgroundColor: 'white',
    minHeight: 50,
    justifyContent: 'space-between',
  },
  iosFormContainer: {
    width: '100%',
    alignItems: 'flex-start',
    marginVertical: 4,
  },
  text: {
    fontSize: 14,
    height: '100%',
    flex: 1,
    fontWeight: '500',
  },
  icon: {
    margin: 4,
  },
  errorMessage: { fontSize: 10, marginLeft: 8 },
});
