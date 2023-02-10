import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f6f6',
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  text: {
    fontSize: 14,
    height: '100%',
    flex: 1,
    paddingVertical: 0,
  },
  formButton: {
    minHeight: 50,
    justifyContent: 'space-between',
  },
  formButtonText: {
    fontSize: 14,
    height: '100%',
    flex: 1,
    fontWeight: '500',
  },
  formButtonIcon: {
    height: 16,
    width: 16,
    margin: 4,
  },
  deleteButton: {
    marginVertical: 12,
    marginBottom: 50,
    fontWeight: 'bold',
  },
  searchInputContainer: {
    flexDirection: 'row',
    flex: 1,
    height: 36,
    borderWidth: 1,
    paddingLeft: 20,
    alignSelf: 'stretch',
    marginVertical: 8,
    alignItems: 'center',
    borderRadius: 25,
    marginRight: 16,
    borderColor: 'lightgray',
    backgroundColor: 'white',
  },

  searchInputIcon: {
    marginRight: 8,
  },
  searchInput: { flex: 1 },
  titleContainer: {
    width: '100%',
    height: 32,
    justifyContent: 'flex-end',
  },
  title: {
    paddingLeft: 10,
    fontSize: 14,
    paddingBottom: 6,
    fontWeight: '500',
  },
  buttonContainer: {
    justifyContent: 'flex-start',
    alignItems: 'center',
    textAlignVertical: 'top',
    paddingVertical: 12,
    flexDirection: 'row',
    paddingHorizontal: 16,
    minHeight: 50,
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
    marginTop: 16,
    marginLeft: 16,
    marginRight: 8,
    height: 32,
    width: 32,
  },
});
