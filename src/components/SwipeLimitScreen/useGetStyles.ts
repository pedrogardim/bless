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
      height: '40%',
      resizeMode: 'contain',
      marginBottom: 35,
    },
    title: {
      textAlign: 'center',
      marginBottom: 8,
    },
    text: {
      textAlign: 'center',
    },
    marginText: {
      textAlign: 'center',
      marginVertical: 16,
    },
    button: {
      textAlign: 'center',
      marginBottom: 48,
    },
  });

  return { styles };
};

export default useGetStyles;
