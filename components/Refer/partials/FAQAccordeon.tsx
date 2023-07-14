import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Text, Accordion } from 'uikit';

export default function FAQAccordeon() {
  const { t } = useTranslation();
  const [showAccordion, setShowAccordion] = useState<null | number>(null);

  return (
    <View className="bg-gray-1 mt-4">
      <View className="px-4 py-3">
        <Text size="h4" bold className="text-gray-3">
          {t('referAFriend.faq.title')}
        </Text>
      </View>
      {['howItWorks', 'rewards', 'rewardTime'].map((item, index) => (
        <View key={index}>
          <Accordion
            show={showAccordion === index}
            variant="background"
            onPress={() =>
              setShowAccordion(prev => (prev === index ? null : index))
            }
            title={t(`referAFriend.faq.${item}.title`)}
          >
            <View className="px-4 py-3">
              <Text className="text-gray-3">
                {t(`referAFriend.faq.${item}.text`)}
              </Text>
            </View>
          </Accordion>
        </View>
      ))}
    </View>
  );
}
