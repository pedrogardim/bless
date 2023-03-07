import React, { useEffect, useState } from 'react';
import { TextInput, View } from 'react-native';
import { useSelector } from 'react-redux';
import { Dialog, Button, Text, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
//@ts-ignore
import { reportUser } from '../../../utils/reportUtils';
import checkValidation from '../../../utils/checkValidation';

import styles from './styles';

interface ProfileCardProps {
  open: boolean;
  onClose: () => void;
  user: {
    _id: string;
  };
  onPress: () => void;
  onReported: () => void;
  matchId?: string;
}

const ReportDialog = ({
  user,
  open,
  onClose,
  onReported,
  matchId,
}: ProfileCardProps) => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const appUserId = useSelector((state: any) => state.appUser.appUser._id);
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const onReport = async () => {
    const { isValid, error } = checkValidation('reportMessage', message);
    if (!isValid) {
      setErrorMessage(error || '');
      return;
    }
    await reportUser({
      targetId: user._id,
      reporterId: appUserId,
      message,
      matchId,
    });
    onClose();
    onReported();
  };

  useEffect(() => {
    setErrorMessage('');
  }, [message]);

  return (
    <Dialog visible={open} onDismiss={onClose} style={styles.modal}>
      <Dialog.Title>{t('report.reportThisUser')}</Dialog.Title>
      <Dialog.Content>
        <Text>{t('report.reportDisclaimer')}</Text>
        <View style={styles.input}>
          <TextInput
            multiline
            placeholder={t('report.inputPlaceholder') as string}
            onChangeText={setMessage}
          />
        </View>
        {errorMessage && (
          <Text style={{ ...styles.errorMessage, color: colors.primary }}>
            {t(`validation.${errorMessage}`)}
          </Text>
        )}
      </Dialog.Content>
      <Dialog.Actions>
        <Button onPress={onClose} textColor="black">
          {t('ui.cancel')}
        </Button>
        <Button onPress={onReport}>{t('report.report')}</Button>
      </Dialog.Actions>
    </Dialog>
  );
};

export default ReportDialog;
