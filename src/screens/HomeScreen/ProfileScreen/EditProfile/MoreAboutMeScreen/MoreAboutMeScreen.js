import { View, SafeAreaView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Accordion, AccordionItem, TagSelector } from '@ui/components';
import styles from './styles';
import userDataLists from './optionsLists';

const MoreAboutMeScreen = ({ selection, onChange }) => {
  const { t } = useTranslation();

  const onSelectorChange = (key, values) => {
    //   setFormData(prev => ({
    //     ...prev,
    //     moreAboutMe: { ...prev.moreAboutMe, [key]: values },
    //   }));
  };

  const fields = [
    {
      label: t('moreAboutMe.Church'),
      key: 'church',
      maxItems: 3,
    },
    {
      label: t('moreAboutMe.Education'),
      key: 'education',
      maxItems: 1,
    },
    {
      label: t('moreAboutMe.Civil Status'),
      key: 'civilStatus',
      maxItems: 1,
    },

    {
      label: t('moreAboutMe.Children'),
      key: 'childrenOptions',
      maxItems: 1,
    },
    {
      label: t('moreAboutMe.Drink'),
      key: 'drinkOptions',
      maxItems: 1,
    },
  ];

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.container}>
        <Accordion>
          {fields.map(field => (
            <AccordionItem
              title={field.label}
              secondaryText={
                selection &&
                selection[field.key] &&
                selection[field.key].map(e => t(e)).join(', ')
              }>
              <TagSelector
                values={userDataLists[field.key]}
                onChange={sel => onSelectorChange(field.key, sel)}
                initialSelection={
                  selection && selection[field.key] && selection[field.key]
                }
                maxItems={field.maxItems}
                section="moreAboutMe"
              />
            </AccordionItem>
          ))}
        </Accordion>
      </SafeAreaView>
    </View>
  );
};

export default MoreAboutMeScreen;
