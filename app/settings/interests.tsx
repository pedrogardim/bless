import React, { useState } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Stack } from 'expo-router';

import useProfileForm from '@hooks/useProfileForm';

import {
  Button,
  Input,
  Banner,
  Accordion,
  ScrollContainer,
  TagCloud
} from 'uikit';

import { interestCloud } from 'utils/interestCloud';

import { searchValidation } from '@utils/searchUtils';

export default function Interests() {
  const { t } = useTranslation();

  const { user, errors, onChange, onSave } = useProfileForm();

  const [showAccordion, setShowAccordion] = useState<number | null>(0);
  const selectedInterests = user?.profile?.interests || [];

  const [searchValue, setSearchValue] = useState<string>('');

  const getInterests = (interestList: string[]) =>
    interestList
      .map(interest => ({
        value: interest,
        label: t(`MyInterests.${interest}`)
      }))
      .filter(interest => searchValidation(interest.label, searchValue));

  const toggleElement = (itemValue: string) => {
    if (selectedInterests.includes(itemValue)) {
      const updatedInterests = selectedInterests.filter(
        element => element !== itemValue
      );
      onChange('interests', updatedInterests);
    } else {
      onChange('interests', [...selectedInterests, itemValue]);
    }
  };

  return (
    <ScrollContainer className="p-4">
      <Stack.Screen options={{ title: t('profiling.interests.title') }} />
      <View className="flex gap-y-4 justify-between px-0">
        {errors.interests && (
          <Banner
            variant="danger"
            title={t(`profiling.interests.bannerTitleError`)}
            text={t(`profiling.interests.bannerTextError`)}
            className="mb-4"
          />
        )}
        <Input
          placeholder={t('chat.search')}
          value={searchValue}
          onChange={setSearchValue}
          icon="magnify"
        />
        <View className="mb-12">
          {Object.keys(interestCloud)
            .filter(key => getInterests(interestCloud[key]).length > 0)
            .map((key, index1) => (
              <View key={index1}>
                <Accordion
                  show={showAccordion === index1 || !!searchValue.trim()}
                  variant="background"
                  onPress={() =>
                    setShowAccordion(prev => (prev !== index1 ? index1 : null))
                  }
                  title={t(`MyInterestsCategories.${key}`)}
                >
                  <TagCloud
                    options={getInterests(interestCloud[key])}
                    className="py-2"
                    onSelect={(itemValue, itemIndex) =>
                      toggleElement(itemValue)
                    }
                    selection={selectedInterests}
                  />
                </Accordion>
              </View>
            ))}
        </View>
        {/* TODO: implement suggestion button */}
        {/* <Button
          variant="secondary"
          onPress={() => {}}
          label={t('profiling.interests.suggest')}
          block
          className="mt-8"
        /> */}

        <Button onPress={onSave} label={t('ui.save')} block className="mb-6" />
      </View>
    </ScrollContainer>
  );
}
