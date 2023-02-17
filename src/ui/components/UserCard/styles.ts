import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  card: {
    width: '100%',
  },
  news_image_style: {
    flexDirection: 'column',
    justifyContent: 'flex-end',
    borderRadius: 15,
    overflow: 'hidden',
    backgroundColor: 'white',
    height: '100%',
  },
  gradientOverlay: {
    position: 'absolute',
    height: '100%',
    width: '100%',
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
