import React, { useState } from 'react';
import { View, TouchableOpacity, Platform } from 'react-native';
import { Button, Text } from 'react-native-paper';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import DateTimePicker, {
  DateTimePickerAndroid,
} from '@react-native-community/datetimepicker';

import styles from './styles';

const DatePicker = ({ initialDate, onChange, label, inline }) => {
  const [date, setDate] = useState(initialDate || new Date());

  const isIOS = Platform.OS === 'ios';

  const dateString = date
    ? new Date(date).getDate() +
      '/' +
      (new Date(date).getMonth() + 1) +
      '/' +
      new Date(date).getFullYear()
    : '';

  const openAndroidPicker = () =>
    DateTimePickerAndroid.open({
      locale: 'pt-BR',
      value: new Date(date),
      onChange: onDateChange,
    });

  const onDateChange = (_, selectedDate) => {
    const currentDate = selectedDate;
    onChange(selectedDate.toUTCString());
    setDate(currentDate);
  };

  return (
    <View>
      {!inline && (
        <View style={styles.titleContainer}>
          <Text style={styles.title}>{label}</Text>
        </View>
      )}
      {!isIOS &&
        (inline ? (
          <Button mode="outlined" onPress={openAndroidPicker}>
            {dateString}
          </Button>
        ) : (
          <TouchableOpacity
            style={styles.formContainer}
            onPress={openAndroidPicker}
          >
            <Text style={styles.text}>{dateString}</Text>
            <Icon size={20} name="chevron-right" styles={styles.icon} />
          </TouchableOpacity>
        ))}

      {isIOS && (
        <View
          style={!inline && [styles.formContainer, styles.iosButtonContainer]}
        >
          <DateTimePicker
            locale="pt-BR"
            value={new Date(date)}
            mode="date"
            display={inline ? 'spinner' : 'default'}
            onChange={onDateChange}
          />
        </View>
      )}
    </View>
  );
};

export default DatePicker;
