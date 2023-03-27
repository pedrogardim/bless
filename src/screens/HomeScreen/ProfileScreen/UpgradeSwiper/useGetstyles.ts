import { StyleSheet } from 'react-native';
import { useTheme } from 'react-native-paper';

const useGetStyles = () => {
  const { colors } = useTheme();

  const styles = StyleSheet.create({
    container: {
      justifyContent: 'center',
      flex: 0.45,
      marginBottom: 48,
      width: '100%',
    },
    slide: {
      padding: 16,
      width: '100%',
      flex: 1,
      paddingTop: 32,
    },
    slideTitleContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 16,
    },
    slideIcon: {
      width: 20,
      height: 20,
      color: colors.primary,
      marginHorizontal: 8,
    },
    slideText: {
      textAlign: 'center',
    },
    activeDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      margin: 3,
      backgroundColor: colors.primary,
    },
    upgradeButton: {
      alignSelf: 'center',
      minWidth: '80%',
    },
  });
  return { styles };
};

export default useGetStyles;
