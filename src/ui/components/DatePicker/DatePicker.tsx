import React, { useState } from 'react';
import { View, TouchableOpacity, Platform } from 'react-native';
import { Button, Text, useTheme } from 'react-native-paper';
//@ts-ignore
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import DateTimePicker, {
  DateTimePickerAndroid,
} from '@react-native-community/datetimepicker';

import styles from './styles';
import FormSection from '../FormSection/FormSection';

interface DatePickerProps {
  initialDate: Date;
  onChange: (newDate: string) => void;
  label?: string;
  inline?: boolean;
  error?: string;
}

const DatePicker = ({
  initialDate,
  onChange,
  label,
  inline,
  error,
}: DatePickerProps) => {
  const { colors } = useTheme();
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
      // locale: 'pt-BR',
      value: new Date(date),
      onChange: onDateChange,
    });

  const onDateChange = (_: any, selectedDate: Date | undefined) => {
    const currentDate = selectedDate;
    onChange((selectedDate as Date).toUTCString());
    setDate(currentDate as Date);
  };

  let content;

  if (inline) {
    content = (
      <View>
        {isIOS && (
          <View style={styles.formContainer}>
            <DateTimePicker
              locale="pt-BR"
              value={new Date(date)}
              mode="date"
              display="spinner"
              onChange={onDateChange}
            />
          </View>
        )}
        {!isIOS && (
          <Button mode="outlined" onPress={openAndroidPicker}>
            {dateString}
          </Button>
        )}
      </View>
    );
  } else {
    content = (
      <>
        <FormSection title={label} compact>
          {isIOS && (
            <View style={styles.iosFormContainer}>
              <DateTimePicker
                locale="pt-BR"
                value={new Date(date)}
                mode="date"
                display="default"
                onChange={onDateChange}
              />
            </View>
          )}
          {!isIOS && (
            <TouchableOpacity
              style={styles.formContainer}
              onPress={openAndroidPicker}
            >
              <Text style={styles.text}>{dateString}</Text>
              <Icon size={20} name="chevron-right" styles={styles.icon} />
            </TouchableOpacity>
          )}
        </FormSection>
        {error && (
          <Text style={{ ...styles.errorMessage, color: colors.primary }}>
            {error}
          </Text>
        )}
      </>
    );
  }

  return content;
};

export default DatePicker;
