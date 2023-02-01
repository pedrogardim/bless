import { useState } from 'react';
import { View, Text, TouchableOpacity, Platform } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import DateTimePicker from '@react-native-community/datetimepicker';

import styles from './styles';

const DatePicker = ({ initialDate, onChange, label }) => {
  const [date, setDate] = useState(initialDate || new Date());
  const [show, setShow] = useState(false);

  const isIOS = Platform.OS === 'ios';

  const dateString = date
    ? new Date(date).getDate() +
      '/' +
      (new Date(date).getMonth() + 1) +
      '/' +
      new Date(date).getFullYear()
    : '';

  const onDateChange = (_, selectedDate) => {
    const currentDate = selectedDate;
    onChange(selectedDate.toUTCString());
    setShow(false);
    setDate(currentDate);
  };

  const showDatepicker = () => {
    setShow(true);
  };

  return (
    <>
      <View>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>{label}</Text>
        </View>
        {!isIOS && (
          <TouchableOpacity
            style={styles.buttonContainer}
            onPress={showDatepicker}>
            {!isIOS && (
              <>
                <Text style={styles.text}>{dateString}</Text>
                <Icon size={20} name="chevron-right" styles={styles.icon} />
              </>
            )}
            {show && (
              <DateTimePicker
                value={new Date(date)}
                mode="date"
                onChange={onDateChange}
              />
            )}
          </TouchableOpacity>
        )}
        {isIOS && (
          <View style={[styles.buttonContainer, styles.iosButtonContainer]}>
            <DateTimePicker
              locale="pt-BR"
              value={new Date(date)}
              mode="date"
              onChange={onDateChange}
            />
          </View>
        )}
      </View>
    </>
  );
};

export default DatePicker;
