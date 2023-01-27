import { Text, View } from 'react-native';
import { Button } from 'react-native-paper';

import styles from './styles';

const ProfileScreen = ({ mainNavigation }) => {
  const logout = () => mainNavigation.navigate('Auth');
  const details = () => mainNavigation.navigate('ProfileDetails');
  const settings = () => mainNavigation.navigate('Settings');

  return (
    <View style={styles.container}>
      <Button
        onPress={logout}
        mode="contained"
      >
        Logout
      </Button>
      <Button
        onPress={details}
        mode="contained"
      >
        Details
      </Button>
      <Button
        onPress={settings}
        mode="contained"
      >
        Settings
      </Button>
      <Text>ProfileScreen</Text>
    </View>
  );
};

export default ProfileScreen;
