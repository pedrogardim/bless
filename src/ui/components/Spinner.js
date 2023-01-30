import { View, FlatList, ActivityIndicator } from 'react-native';

const Spinner = ({ item }) => (
  <View style={styles.container}>
    <ActivityIndicator style={{ marginTop: 15 }} size="small" />
  </View>
);

export default Spinner;
