import { ScrollView } from 'react-native';
import { Button } from 'react-native-paper';

import { useTranslation } from 'react-i18next';
import { useTheme } from 'react-native-paper';

import { Input, TagSelector, ProfileCard } from '@ui/components';

import styles from './styles';

const DUMMY_INTERESTS = ['hey', 'foo', 'goo', 'doo'];

const EditProfileScreen = ({ navigation }) => {
  const { t } = useTranslation();
  const { colors } = useTheme();

  return (
    <ScrollView style={styles.container}>
      <ProfileCard />
      <Input
        id="faithdescription"
        maxLength={60}
        label={t('profile.fields.faithDescription')}
        placeholder={t('profile.placeholder.faithDescription')}
      />
      <Input
        multiline
        maxLength={150}
        label={t('profile.fields.bio')}
        placeholder={t('profile.placeholder.bio')}
      />
      <Input
        id="job"
        maxLength={60}
        label={t('profile.fields.job')}
        placeholder={t('profile.placeholder.job')}
      />
      <TagSelector
        text={DUMMY_INTERESTS ? DUMMY_INTERESTS.map(e => t(e)).join(', ') : ''}
        onPress={() => navigation.navigate('Interests')}
        label={t('profile.fields.myInterests')}
      />
      <TagSelector
        text={DUMMY_INTERESTS ? DUMMY_INTERESTS.map(e => t(e)).join(', ') : ''}
        onPress={() => navigation.navigate('MoreAboutMe')}
        label={t('profile.fields.moreAboutMe')}
      />
      <Button mode="contained" style={styles.button} onPress={() => {}}>
        {t('settings.save')}
      </Button>
    </ScrollView>
  );
};

export default EditProfileScreen;
