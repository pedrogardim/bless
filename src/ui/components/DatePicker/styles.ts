import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  button: {
    borderBottomColor: '#f5f5f5',
    alignItems: 'center',
    height: 42,
    flexDirection: 'row',
    borderBottomWidth: 0,
    justifyContent: 'space-between',
    paddingHorizontal: 15,
  },
  iosFormContainer: {
    width: '100%',
    alignItems: 'flex-start',
    marginVertical: 4,
  },
  text: {
    fontSize: 14,
    flex: 1,
    fontWeight: '500',
  },
  icon: {
    margin: 4,
  },
  errorMessage: { fontSize: 10, marginLeft: 8 },
  modal: {
    backgroundColor: 'white',
    borderRadius: 16,
    justifyContent: 'center',
  },
});
