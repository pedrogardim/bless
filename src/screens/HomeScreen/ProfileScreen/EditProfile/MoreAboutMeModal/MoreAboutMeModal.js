import { useState } from 'react';

import {
  View,
  SafeAreaView,
  Text,
  Modal,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { Accordion, AccordionItem, TagSelector } from '@ui/components';
import styles from './styles';
import userDataLists from './optionsLists';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const DUMMY_SELECTION = ['hey', 'foo', 'goo', 'doo'];

const MoreAboutMeModal = ({ selection, onChange }) => {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();

  const [open, setOpen] = useState(false);

  const onSelectorChange = value => onChange && onChange();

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
      key: 'children',
      maxItems: 1,
    },
    {
      label: t('moreAboutMe.Drink'),
      key: 'drink',
      maxItems: 1,
    },
  ];

  return (
    <>
      <View>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>{t('profile.fields.moreAboutMe')}</Text>
        </View>
        <TouchableOpacity
          style={styles.buttonContainer}
          onPress={() => setOpen(true)}>
          <Text
            style={styles.buttonText}
            numberOfLines={3}
            ellipsizeMode="tail">
            {DUMMY_SELECTION.map(e => t(e)).join(', ')}
          </Text>
          <Icon size={20} name="chevron-right" styles={styles.icon} />
        </TouchableOpacity>
      </View>
      <Modal animationType="slide" visible={open}>
        <View style={[styles.container, { marginTop: insets.top }]}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setOpen(false)}>
            <Icon color="gray" name="chevron-left" size={32} />
          </TouchableOpacity>
          <SafeAreaView style={styles.container}>
            <Accordion>
              {fields.map(field => (
                <AccordionItem
                  title={field.label}
                  key={field.label}
                  secondaryText={
                    selection &&
                    selection[field.key] &&
                    selection[field.key].map(e => t(e)).join(', ')
                  }>
                  <TagSelector
                    values={userDataLists[field.key]}
                    onChange={sel => onSelectorChange(field.key, sel)}
                    initialSelection={selection && selection[field.key]}
                    maxItems={field.maxItems}
                    section="moreAboutMe"
                  />
                </AccordionItem>
              ))}
            </Accordion>
          </SafeAreaView>
        </View>
      </Modal>
    </>
  );
};

export default MoreAboutMeModal;
