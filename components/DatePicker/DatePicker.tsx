import React, { useState } from 'react';
import { View, TouchableOpacity, Platform } from 'react-native';
import { Text, useTheme, Dialog, Portal } from 'react-native-paper';
import { Button } from 'uikit';
//@ts-ignore
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import DateTimePicker, {
  DateTimePickerAndroid,
} from '@react-native-community/datetimepicker';

import styles from './styles';
import FormSection from '../FormSection/FormSection';

import { useTranslation } from 'react-i18next';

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
  const { t } = useTranslation();
  const { colors } = useTheme();
  const [date, setDate] = useState(initialDate || new Date());
  //only for IOS
  const [modalOpen, setModalOpen] = useState(false);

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
      display: 'spinner',
    });

  const openIOSPicker = () => setModalOpen(true);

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
          <DateTimePicker
            locale="pt-BR"
            value={new Date(date)}
            mode="date"
            display="spinner"
            onChange={onDateChange}
            textColor="white"
          />
        )}
        {!isIOS && (
          <Button
            block
            variant="secondary"
            onPress={openAndroidPicker}
            label={dateString}
          />
        )}
      </View>
    );
  } else {
    content = (
      <>
    <View>
      <View style={[styles.sectionContainer]}>
         <TouchableOpacity
            style={styles.button}
            onPress={isIOS ? openIOSPicker : openAndroidPicker}
          >
            <Text style={styles.text}>{dateString}</Text>
            <Icon size={20} name="chevron-right" styles={styles.icon} />
      </TouchableOpacity>
    </View>
    </View> 
        {isIOS && (
          <Portal>
            <Dialog
              visible={modalOpen}
              onDismiss={() => setModalOpen(false)}
              style={styles.modal}
            >
              <Dialog.Content>
                <DateTimePicker
                  locale="pt-BR"
                  value={new Date(date)}
                  mode="date"
                  display="spinner"
                  onChange={onDateChange}
                />
              </Dialog.Content>
              <Dialog.Actions>
                <Button onPress={() => setModalOpen(false)}>
                  {t('ui.ok')}
                </Button>
              </Dialog.Actions>
            </Dialog>
          </Portal>
        )}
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
