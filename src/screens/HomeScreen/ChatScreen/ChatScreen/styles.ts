import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 0,
  },
  sendContainer: {
    width: 40,
    height: 40,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyItems: 'flex-start',
  },
  headerTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyItems: 'flex-start',
  },
  headerText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  iconButton: { marginTop: 0, marginRight: 0 },
  composer: {
    flexDirection: 'row',
    flex: 1,
    alignItems: 'center',
  },
});
