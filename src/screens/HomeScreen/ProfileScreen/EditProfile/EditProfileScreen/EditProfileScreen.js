import { ScrollView } from 'react-native';

import { useTranslation } from 'react-i18next';
import { useTheme } from 'react-native-paper';

import { Button } from 'react-native-paper';

import { Input, TagSelectorButton, ProfileCard } from '@ui/components';

import InterestsModal from '../InterestsModal/InterestsModal';
import MoreAboutMeModal from '../MoreAboutMeModal/MoreAboutMeModal';

import styles from './styles';

const EditProfileScreen = ({ navigation, mainNavigation }) => {
  const { t } = useTranslation();
  const { colors } = useTheme();

  const navigateToBasicInfo = () => navigation.navigate('BasicInfo');
  const onSave = () => {
    mainNavigation.navigate('Home');
  };

  return (
    <ScrollView style={styles.container}>
      <ProfileCard onPress={navigateToBasicInfo} />
      <Input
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
      <InterestsModal />
      <MoreAboutMeModal />
      <Button mode="contained" style={styles.button} onPress={onSave}>
        {t('settings.save')}
      </Button>
    </ScrollView>
  );
};

export default EditProfileScreen;
