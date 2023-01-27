import { View } from 'react-native';
import { Button } from 'react-native-paper';

import { useTranslation } from 'react-i18next';

import styles from './styles';

const AuthScreen = ({ navigation }) => {
  const { t } = useTranslation();
  const handleSkip = () => navigation.navigate('Onboarding');

  return (
    <View style={{ ...styles.container }}>
      <Button
        mode="outlined"
        icon="google"
        textColor="gray"
        style={{ ...styles.button }}
        contentStyle={styles.buttonContent}
        onPress={handleSkip}
      >
        {t('AuthScreen.googleButton')}
      </Button>
      <Button
        mode="contained"
        icon="facebook"
        style={{ ...styles.button, backgroundColor: '#3b5998' }}
        contentStyle={styles.buttonContent}
        onPress={handleSkip}
      >
        {t('AuthScreen.facebookButton')}
      </Button>
      <Button
        mode="contained"
        icon="message-processing"
        style={{ ...styles.button }}
        contentStyle={styles.buttonContent}
        onPress={handleSkip}
      >
        {t('AuthScreen.smsButton')}
      </Button>
    </View>
  );
};

export default AuthScreen;
