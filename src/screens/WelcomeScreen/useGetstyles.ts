import { StyleSheet } from 'react-native';
import { useTheme } from 'react-native-paper';

const useGetStyles = () => {
  const { colors } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.onPrimary,
    },
    swiperContainer: { height: '80%' },
    slide: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 16,
    },
    title: {
      textAlign: 'center',
      marginTop: 32,
      color: colors.primary,
    },
    text: {
      marginTop: 16,
      marginBottom: 16,
      textAlign: 'center',
    },
    swiperDot: {
      backgroundColor: 'rgba(0,0,0,0.2)',
      width: 8,
      height: 8,
      borderRadius: 8,
      marginLeft: 4,
      marginRight: 4,
    },
    swiperActiveDot: {
      width: 8,
      height: 8,
      borderRadius: 8,
      marginLeft: 4,
      marginRight: 4,
      backgroundColor: colors.primary,
    },
    buttonsContainer: {
      height: '12%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-end',
      width: '90%',
    },
    buttonContinue: {
      flexDirection: 'row-reverse',
    },
    blessLogo: { height: 98 },
    image: {
      // height: '40%',
      resizeMode: 'contain',
      alignSelf: 'center',
      marginBottom: 35,
      height: 185,
      // marginBottom: 30,
      width: 300,
      marginTop: 30,
    },
  });
  return { styles };
};

export default useGetStyles;
