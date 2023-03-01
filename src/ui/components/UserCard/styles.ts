import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  card: {
    width: '100%',
  },
  cardContent: {
    flexDirection: 'column',
    justifyContent: 'flex-end',
    overflow: 'hidden',
    backgroundColor: 'black',
    height: '100%',
    paddingBottom: 64 + 24,
    borderRadius: 16,
  },
  gradientOverlay: {
    position: 'absolute',
    height: '100%',
    width: '100%',
    borderRadius: 16,
  },
  name_info_container: {
    padding: 20,
    flexDirection: 'row',
  },
  userDetailContainer: {
    justifyContent: 'flex-end',
    padding: 16,
    flex: 4,
  },
  name_style: {
    fontSize: 24,
    fontWeight: '700',
    color: 'white',
    marginBottom: 5,
    backgroundColor: 'transparent',
  },
  txtBox: {
    marginVertical: 4,
    flexDirection: 'row',
  },
  icon: {
    width: 20,
    height: 20,
    tintColor: 'white',
    resizeMode: 'contain',
  },
  label: {
    paddingLeft: 10,
    fontSize: 16,
    fontWeight: '400',
    color: 'white',
    backgroundColor: 'transparent',
    marginRight: 32,
  },
  detailBtn: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    // zIndex: 3000
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
});
