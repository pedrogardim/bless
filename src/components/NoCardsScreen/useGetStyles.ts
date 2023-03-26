import { StyleSheet } from 'react-native';
import { useTheme } from 'react-native-paper';

const useGetStyles = () => {
  const { colors } = useTheme();

  const styles = StyleSheet.create({
    container: {
      width: '100%',
      flex: 1,
      backgroundColor: colors.onPrimary,
    },
    contentContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      padding: 32,
      flex: 1,
    },
    animation: {
      height: '30%',
      resizeMode: 'contain',
      marginBottom: 35,
    },
    title: {
      textAlign: 'center',
      marginBottom: 16,
    },
    text: {
      textAlign: 'center',
      marginBottom: 24,
    },
    button: {
      textAlign: 'center',
      marginBottom: 48,
    },
  });

  return { styles };
};

export default useGetStyles;
