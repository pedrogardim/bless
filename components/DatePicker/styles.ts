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
