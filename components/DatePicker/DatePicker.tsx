import React, { useState } from 'react';
import { View, TouchableOpacity, Platform } from 'react-native';
import { Button, Text, Modal } from 'uikit';
import DateTimePicker, {
  DateTimePickerAndroid,
} from '@react-native-community/datetimepicker';

import classNames from 'classnames';

import { useTranslation } from 'react-i18next';

import moment from 'moment';

interface DatePickerProps {
  initialDate: Date;
  onChange: (newDate: Date) => void;
  label?: string;
  inline?: boolean;
  helperText?: string | null;
  error?: boolean | null;
  style?: object[];
}

const DatePicker = ({
  initialDate,
  onChange,
  label,
  inline,
  error,
  helperText,
  style,
}: DatePickerProps) => {
  const { t } = useTranslation();
  const [date, setDate] = useState(initialDate || new Date());
  //only for IOS
  const [modalOpen, setModalOpen] = useState(false);

  const isIOS = Platform.OS === 'ios';

  const dateString = moment(date).format('DD/MM/YYYY');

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
    onChange(selectedDate as Date /* .toUTCString() */);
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
      <View style={style}>
        {label && (
          <Text size="h6" className="text-gray-4 mb-1">
            {label}
          </Text>
        )}
        <TouchableOpacity
          className={classNames(
            'bg-gray-1',
            'rounded-full',
            'border border-gray-1',
            'focus:border-gray-4',
            error && 'border-danger',
            'flex-row items-center',
          )}
          onPress={isIOS ? openIOSPicker : openAndroidPicker}
        >
          <Text
            className={classNames(
              'font-sans',
              'text-gray-5',
              'py-3 px-4',
              'w-full',
            )}
          >
            {dateString}
          </Text>
        </TouchableOpacity>
        {isIOS && (
          <Modal
            show={modalOpen}
            onClose={() => setModalOpen(false)}
            ctaPrimary={{ label: 'Ok', onPress: () => setModalOpen(false) }}
            title={t('profiling.birthday.title')}
          >
            <DateTimePicker
              locale="pt-BR"
              value={new Date(date)}
              mode="date"
              display="spinner"
              onChange={onDateChange}
              themeVariant="dark"
            />
          </Modal>
        )}
        {helperText && (
          <Text
            size="h7"
            className={classNames(
              'mt-1',
              'text-gray-2',
              error && 'text-danger',
            )}
          >
            {helperText}
          </Text>
        )}
      </View>
    );
  }

  return content;
};

export default DatePicker;
