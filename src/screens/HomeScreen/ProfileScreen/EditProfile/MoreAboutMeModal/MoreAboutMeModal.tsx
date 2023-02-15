import React, { useState, useMemo } from 'react';
import { View, SafeAreaView, Modal, TouchableOpacity } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import {
  Accordion,
  AccordionItem,
  FormSection,
  TagSelector,
} from '@ui/components';
import styles from './styles';
import userDataLists from './optionsLists';

//@ts-ignore
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export const iconsMap = {
  church: 'cross',
  education: 'school',
  civilStatus: 'heart',
  children: 'baby-face-outline',
  drink: 'glass-wine',
};

type Selection = { [key: string]: string[] };

interface MoreAboutMeModalProps {
  selection: Selection;
  onChange: (newSelection: Selection) => void;
}

const MoreAboutMeModal = ({ selection, onChange }: MoreAboutMeModalProps) => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const [open, setOpen] = useState(false);

  const onSelectorChange = (key: string, value: string[]) => {
    const newInfo = { ...selection };
    newInfo[key] = value;
    onChange(newInfo);
  };

  const flattedSelection = useMemo(
    () => Object.values(selection).flat(1),
    [selection],
  );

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
      <FormSection title={t('profile.fields.moreAboutMe')} compact>
        <TouchableOpacity
          style={styles.buttonContainer}
          onPress={() => setOpen(true)}
        >
          <Text
            style={[
              styles.buttonText,
              !flattedSelection.length && { color: colors.tertiary },
            ]}
            numberOfLines={3}
            ellipsizeMode="tail"
          >
            {flattedSelection.length
              ? flattedSelection.map(e => t(`moreAboutMe.${e}`)).join(', ')
              : t('moreAboutMe.placeholder')}
          </Text>
          <Icon size={20} name="chevron-right" styles={styles.icon} />
        </TouchableOpacity>
      </FormSection>
      <Modal animationType="slide" visible={open}>
        <View style={[styles.container, { marginTop: insets.top }]}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setOpen(false)}
          >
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
                    selection[field.key]
                      .map(e => t(`moreAboutMe.${e}`))
                      .join(', ')
                  }
                >
                  <TagSelector
                    values={userDataLists[field.key]}
                    onChange={(sel: string[]) =>
                      onSelectorChange(field.key, sel)
                    }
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
