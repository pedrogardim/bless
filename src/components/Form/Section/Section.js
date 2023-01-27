import { View } from 'react-native';
import { Text } from 'react-native-paper';

import styles from './styles';

const Section = ({ title, children }) => (
  <View>
    <View
      style={{
        ...styles.titleContainer,
        height: !title ? 32 : 55,
      }}
    >
      {title && <Text style={styles.title}>{title}</Text>}
    </View>
    <View style={styles.sectionContainer}>{children}</View>
  </View>
);

export default Section;
