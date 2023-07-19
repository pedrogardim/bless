import React, { useState } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Stack } from 'expo-router';

import useFormValidate from '@hooks/useFormValidate';
import {
  Button,
  Input,
  Banner,
  Accordion,
  ScrollContainer,
  TagCloud,
} from 'uikit';

import { interestCloud } from '@utils/interestCloud';

export default function Interests() {
  const { t } = useTranslation();

  const [showAccordion, setShowAccordion] = useState(0);
  const [selectedInterests, setSelectedInterests] = useState(
    [],
    // user.profile.interests,
  );

  const [searchValue, setSearchValue] = useState<string>('');

  const getInterests = interestList =>
    interestList.map(interest => ({
      value: interest,
      label: t(`MyInterests.${interest}`),
    }));

  const toggleElement = itemValue => {
    // if (selectedInterests.includes(itemValue)) {
    //   const updatedInterests = selectedInterests.filter(
    //     element => element !== itemValue,
    //   );
    //   onChange(screen, updatedInterests);
    //   setSelectedInterests(updatedInterests);
    // } else {
    //   onChange(screen, [...selectedInterests, itemValue]);
    //   setSelectedInterests([...selectedInterests, itemValue]);
    // }
  };

  return (
    <ScrollContainer className="p-4">
      <Stack.Screen options={{ title: t('profiling.interests.title') }} />
      <View className="flex gap-y-4 justify-between px-0">
        {/* {errorMessage && (
            <Banner
              variant="danger"
              // title={errorMessage}
              title={t(`profiling.${screen}.bannerTitleError`)}
              text={t(`profiling.${screen}.bannerTextError`)}
              className="mb-4"
            />
          )} */}
        <Input
          placeholder={t('chat.search')}
          value={searchValue}
          onChange={setSearchValue}
          icon="magnify"
        />
        <View className="mb-12">
          {Object.keys(interestCloud).map((key, index1) => (
            <View key={index1}>
              <Accordion
                show={showAccordion === index1}
                variant="background"
                onPress={() => setShowAccordion(index1)}
                title={t(`MyInterestsCategories.${key}`)}
              >
                <TagCloud
                  options={getInterests(interestCloud[key])}
                  className="py-2"
                  onSelect={(itemValue, itemIndex) => toggleElement(itemValue)}
                  selection={selectedInterests}
                />
              </Accordion>
            </View>
          ))}
        </View>

        <Button
          variant="secondary"
          onPress={() => {}}
          label={t('profiling.interests.suggest')}
          block
          className="mt-8"
        />

        <Button
          onPress={() => {}}
          label={t('ui.save')}
          block
          className="mb-6"
        />
      </View>
    </ScrollContainer>
  );
}
