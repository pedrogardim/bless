import { Dimensions, StyleSheet } from 'react-native';

const DEVICE_HEIGHT = Dimensions.get('window').height;

export default StyleSheet.create({
  cardDetailContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    backgroundColor: 'white',
  },
  body: {
    flex: 1,
  },
  bodyContent: {
    paddingBottom: 32,
  },
  photoView: {
    width: '100%',
    height: DEVICE_HEIGHT * 0.5,
    backgroundColor: 'white',
  },
  profilePhoto: {
    width: '100%',
    height: '100%',
  },
  backView: {
    position: 'absolute',
    top: DEVICE_HEIGHT * 0.467,
    right: 20,
    width: 55,
    height: 55,
    borderRadius: 27.5,
    backgroundColor: '#db6470',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
    tintColor: 'white',
  },
  titleView: {
    maxWidth: '100%',
    paddingHorizontal: 12,
    marginTop: 12,
    marginBottom: 4,
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  nameText: {
    marginRight: 6,
    flexShrink: 1,
  },
  ageText: {
    bottom: 1,
    marginLeft: 6,
  },
  captionView: {
    width: '100%',
    paddingHorizontal: 12,
  },
  goldIcon: {
    alignSelf: 'center',
  },
  itemView: {
    width: '100%',
    paddingVertical: 2,
    marginVertical: 2,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
  },
  text: {
    paddingLeft: 10,
    marginRight: 32,
    fontSize: 16,
    backgroundColor: 'transparent',
  },
  lineView: {
    marginTop: 4,
    width: '100%',
    height: 1,
    backgroundColor: '#e0e0e0',
  },
  bioView: {
    width: '100%',
    paddingHorizontal: 64,
    marginVertical: 15,
  },
  label: {
    fontSize: 20,
  },
  bioText: {
    fontSize: 20,
    textAlign: 'center',
  },
  instagramView: {
    width: '100%',
    paddingHorizontal: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 16,
  },
  slide: {
    flex: 1,
    justifyContent: 'center',
  },
  myphotosItemView: {
    margin: 4,
    flex: 1,
    minWidth: '28%',
    backgroundColor: '#e0e0e0',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: '30%',
  },
  inlineActionsContainer: {
    flex: 1,
    width: '100%',
    //backgroundColor: appearance === 'dark' ? '#000011' : '#ffffee',
    alignSelf: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: 0,
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 1,
    backgroundColor: 'rgba(0, 0, 0,0.3)',
    borderRadius: 32,
    padding: 4,
  },
  closeButton__text: {
    backgroundColor: 'transparent',
    fontSize: 35,
    lineHeight: 35,
    color: '#FFF',
    textAlign: 'center',
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 8,
  },
  reportButton: {
    margin: 16,
  },
  blockButton: {
    marginTop: 0,
    marginBottom: 16,
    marginHorizontal: 16,
  },
});
