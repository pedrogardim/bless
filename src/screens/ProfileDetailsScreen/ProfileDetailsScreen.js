import { View } from 'react-native';
import { Button, Text } from 'react-native-paper';

import { useTranslation } from 'react-i18next';
import { useTheme } from 'react-native-paper';

import styles from './styles';

const ProfileDetaisScreen = ({ navigation }) => {
  const { t } = useTranslation();
  const { colors } = useTheme();

  return (
    <View style={{ ...styles.container }}>
      <Text>ProfileDetaisScreen</Text>
    </View>
  );
};

export default ProfileDetaisScreen;
