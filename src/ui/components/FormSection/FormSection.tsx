import React from 'react';
import { View } from 'react-native';
import { Text } from 'react-native-paper';

import styles from './styles';

interface FormSectionProps {
  title?: string | React.ReactNode;
  children: React.ReactNode;
  compact?: boolean;
}

const FormSection: React.FC<FormSectionProps> = ({
  title,
  children,
  compact,
}) => {
  const renderTitle = () =>
    title && typeof title === 'string' ? (
      <Text style={styles.title}>{title}</Text>
    ) : (
      title
    );
  return (
    <View>
      <View style={[styles.titleContainer, compact && styles.compactTitle]}>
        {renderTitle()}
      </View>
      <View style={[styles.sectionContainer, compact && styles.compact]}>
        {children}
      </View>
    </View>
  );
};

export default FormSection;
