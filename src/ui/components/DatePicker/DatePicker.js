import { useState } from 'react';
import { View, Text, TouchableOpacity, Platform } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import DateTimePicker from '@react-native-community/datetimepicker';

import styles from './styles';

const DatePicker = ({ initialDate, onChange, label }) => {
  const [date, setDate] = useState(new Date(1598051730000));
  const [show, setShow] = useState(false);

  const isIOS = Platform.OS === 'ios';

  const onDateChange = (_, selectedDate) => {
    const currentDate = selectedDate;
    onChange(selectedDate);
    setShow(false);
    setDate(currentDate);
  };

  const showDatepicker = () => {
    setShow(true);
  };

  const hideDatepicker = () => {
    setShow(false);
  };

  return (
    <>
      <View>
        <View style={styles.titleContainer}>
          <Text
            style={{
              ...styles.title /* , color: textColor ? textColor : ''  */,
            }}>
            {label}
          </Text>
        </View>
        {!isIOS && (
          <TouchableOpacity
            style={styles.buttonContainer}
            onPress={showDatepicker}>
            {!isIOS && (
              <>
                <Text
                  style={styles.text}
                  numberOfLines={3}
                  ellipsizeMode="tail">
                  {date
                    ? date.getDate() +
                      '/' +
                      (date.getMonth() + 1) +
                      '/' +
                      date.getFullYear()
                    : ''}
                </Text>
                <Icon size={20} name="chevron-right" styles={styles.icon} />
              </>
            )}
            {show && (
              <DateTimePicker
                locale="pt-BR"
                value={date}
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
              value={date}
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
