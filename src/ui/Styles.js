import { StyleSheet, Dimensions } from 'react-native';
import { useTheme } from 'react-native-paper';

const useGetStyles = () => {
  const { colors } = useTheme();

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
};

export default useGetStyles;
