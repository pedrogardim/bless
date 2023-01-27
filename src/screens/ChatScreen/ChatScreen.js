import { useEffect } from 'react';
import { View } from 'react-native';
import { Text } from 'react-native-paper';

import { useTranslation } from 'react-i18next';
import { useTheme } from 'react-native-paper';

import styles from './styles';

const ChatScreen = ({ navigation }) => {
  const { t } = useTranslation();
  const { colors } = useTheme();

  useEffect(() => {
    navigation.setOptions({ title: 'Some user name!' });
  }, [navigation]);

  return (
    <View style={{ ...styles.container }}>
      <Text>ChatScreen</Text>
    </View>
  );
};

export default ChatScreen;
