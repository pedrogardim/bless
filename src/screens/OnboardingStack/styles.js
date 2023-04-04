import { Dimensions } from 'react-native';
const { width, height } = Dimensions.get('window');

export default {
  container: {
    flex: 1,
    backgroundColor: '#fff',
    width: '100%',
    paddingHorizontal: 30,
  },

  scrollStyle: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    flexDirection: 'column',
    flex: 1,
  },
  textContainer: {
    marginBottom: 16,
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  tickIcon: {
    height: 20,
    width: 20,
    marginRight: 8,
  },
  flexWrap: {
    width: '100%',
    height: 0,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 45,
    marginBottom: 22,
    alignSelf: 'stretch',
    textAlign: 'left',
  },
  text: {
    marginLeft: 30,
  },
  subTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    alignSelf: 'stretch',
    textAlign: 'left',
    lineHeight: 32,
  },
  fieldDescriptionText: {
    color: 'gray',
  },
  fieldDescriptionContainer: {
    width: '80%',
    marginTop: 16,
    alignSelf: 'flex-start',
  },
  conditionsText: {
    alignSelf: 'flex-start',
    marginBottom: 16,
  },
  sendContainer: {
    width: '70%',
    borderRadius: 25,
    padding: 10,
    marginTop: 30,
    alignSelf: 'center',
  },
  sendText: {
    color: '#ffffff',
  },
  input: {
    height: 42,
    borderRadius: 25,
    // height: 52,
    // borderRadius: 28,
    // fontSize: 18,
    borderWidth: 1,
    borderColor: 'gray',
    backgroundColor: 'white',
    paddingLeft: 10,
    alignSelf: 'stretch',
    alignItems: 'center',
  },
  flagStyle: {
    width: 35,
    height: 25,
    borderColor: 'black',
    borderBottomLeftRadius: 25,
    borderTopLeftRadius: 25,
  },
  phoneInputTextStyle: {
    borderLeftWidth: 1,
    height: 42,
    fontSize: 15,
    borderTopRightRadius: 25,
    paddingLeft: 10,
  },
  // code input style
  root: {
    padding: 20,
    minHeight: 300,
    alignItems: 'center',
  },
  codeFieldContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  focusCell: {
    borderColor: '#000',
  },
  orTextStyle: {
    marginTop: 40,
    marginBottom: 10,
    alignSelf: 'center',
  },
  tos: {
    marginTop: 40,
    alignItems: 'center',
    justifyContent: 'center',
    height: 30,
  },
  permissionsButton: {
    marginTop: 16,
    minWidth: '80%',
  },
  button: {
    marginTop: 32,
    minWidth: '80%',
  },
  invalidButton: {
    minWidth: '80%',
  },
  genderButton: {
    minWidth: '60%',
    borderRadius: 48,
    height: 40,
    marginTop: 16,
  },
  genderButtonContent: {
    height: '100%',
  },
  invalidText: {
    color: 'red',
  },
  illustration: {
    resizeMode: 'contain',
    height: '35%',
    width: '100%',
  },
  spinnerContainer: {
    height: 64,
    width: 64,
  },
  tcContainer: {
    marginTop: 15,
    marginBottom: 25,
    height: height - 330,
  },
};
