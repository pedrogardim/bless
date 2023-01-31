import { useEffect } from 'react';

import { ScrollView } from 'react-native';
import { Button } from 'react-native-paper';

import { useTranslation } from 'react-i18next';
import { useTheme } from 'react-native-paper';

import {
  Input,
  Select,
  FormSection,
  PhotoSelector,
  DatePicker,
} from '@ui/components';

import styles from './styles';

const BasicInfoScreen = ({ mainNavigation }) => {
  const { t } = useTranslation();
  const onSave = () => {
    mainNavigation.navigate('Home');
  };

  return (
    <ScrollView style={styles.container}>
      <PhotoSelector />
      <Input
        maxLength={24}
        label={t('profile.fields.name')}
        placeholder={t('profile.placeholder.name')}
      />
      <Input
        maxLength={24}
        label={t('profile.fields.place')}
        placeholder={t('profile.placeholder.place')}
      />
      <DatePicker label={t('profile.fields.birthday')} onChange={() => {}} />
      <FormSection title={t('profile.fields.gender')}>
        <Select
          label={t('profile.placeholder.gender')}
          options={['male', 'female']}
          displayOptions={[
            t('settings.genderOpt.male'),
            t('settings.genderOpt.female'),
          ]}
        />
      </FormSection>
      <Input
        maxLength={24}
        label={t('profile.fields.height')}
        placeholder={t('profile.placeholder.height')}
      />
      <Button mode="contained" style={styles.button} onPress={onSave}>
        {t('settings.save')}
      </Button>
    </ScrollView>
  );
};

export default BasicInfoScreen;
