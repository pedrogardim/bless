import React, { useState } from 'react';
import { View } from 'react-native';

import styles from './styles';

const Accordion = ({ children, multi }) => {
  const [selectedItem, setSelectedItem] = useState(multi ? [] : null);

  const onAccordionItemPress = index => {
    setSelectedItem(prev =>
      multi
        ? prev.includes(index)
          ? prev.filter(e => e !== index)
          : [...prev, index]
        : prev === index
        ? null
        : index,
    );
  };

  return (
    <View style={[styles.container]} contentContainerStyle={[styles.container]}>
      {React.Children.map(children, (child, index) =>
        React.cloneElement(child, {
          ...child.props,
          onPress: () => onAccordionItemPress(index),
          open: multi ? selectedItem.includes(index) : selectedItem === index,
        }),
      )}
    </View>
  );
};

export default Accordion;
