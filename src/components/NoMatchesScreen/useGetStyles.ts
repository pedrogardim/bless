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
      resizeMode: 'contain',
      height: '40%',
      width: '100%',
    },
    text: {
      textAlign: 'center',
      marginBottom: 128,
    },
  });

  return { styles };
};

export default useGetStyles;
