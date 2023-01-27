import { View } from 'react-native';
import { Text } from 'react-native-paper';

import { useTranslation } from 'react-i18next';
import { useTheme } from 'react-native-paper';

import styles from './styles';

const SettingScreen = () => {
  const { t } = useTranslation();
  const { colors } = useTheme();

  return (
    <View style={{ ...styles.container }}>
      <Text>SettingScreen</Text>
    </View>
  );
};

export default SettingScreen;
