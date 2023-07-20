import React, { useState } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import useProfilingForm from '@hooks/useProfilingForm';
import {
  Button,
  Container,
  Text,
  Banner,
  Accordion,
  ScrollContainer,
  TagCloud,
} from 'uikit';

import { interestCloud } from '@utils/interestCloud';

const Interests = () => {
  const screen = 'interests';
  const { t } = useTranslation();
  const { user, isModified, errors, onChange, onSubmit } =
    useProfilingForm(screen);

  const [showAccordion, setShowAccordion] = useState(0);
  const [selectedInterests, setSelectedInterests] = useState(
    user.profile.interests || [],
  );

  const getInterests = interestList =>
    interestList.map(interest => ({
      value: interest,
      label: t(`MyInterests.${interest}`),
    }));

  const toggleElement = itemValue => {
    if (selectedInterests.includes(itemValue)) {
      const updatedInterests = selectedInterests.filter(
        element => element !== itemValue,
      );
      onChange(screen, updatedInterests);
      setSelectedInterests(updatedInterests);
    } else {
      onChange(screen, [...selectedInterests, itemValue]);
      setSelectedInterests([...selectedInterests, itemValue]);
    }
  };

  return (
    <ScrollContainer>
      <Container className="flex gap-y-8 justify-between">
        <View>
          <Text size="h2" bold className="mt-8 mb-2">
            {t(`profiling.${screen}.title`)}
          </Text>
          <Text size="h6" className="text-gray-3 mb-6">
            {t(`profiling.${screen}.description`)}
          </Text>
          {!(isModified.interests && errors.interests) && (
            <Banner
              variant="success"
              title={t(`profiling.${screen}.bannerTitle`)}
              text={t(`profiling.${screen}.bannerText`)}
              className="mb-4"
            />
          )}
          {isModified.interests && errors.interests && (
            <Banner
              variant="danger"
              // title={errorMessage}
              title={t(`profiling.${screen}.bannerTitleError`)}
              text={t(`profiling.${screen}.bannerTextError`)}
              className="mb-4"
            />
          )}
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
          onPress={() => onSubmit('/profiling/location')}
          block
          label={t('profiling.next')}
          icon="chevron-right"
        />
      </Container>
    </ScrollContainer>
  );
};

export default Interests;
