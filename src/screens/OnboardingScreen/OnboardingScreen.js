import { View } from 'react-native';
import { Button, Text } from 'react-native-paper';

import { useTranslation } from 'react-i18next';
import { useTheme } from 'react-native-paper';

import styles from './styles';

const OnboardingScreen = ({ navigation }) => {
  const { t } = useTranslation();
  const { colors } = useTheme();

  const handleSkip = () => navigation.navigate('Home');

  return (
    <View style={{ ...styles.container }}>
      <Text>OnboardingScreeen</Text>
      <Button
        mode="contained"
        onPress={handleSkip}
      >
        Skip
      </Button>
    </View>
  );
};

export default OnboardingScreen;
