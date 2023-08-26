import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import useBranchDeepLink from 'hooks/useBranchDeepLink';

import { Container, Text, ScrollContainer, ButtonIcon, Button } from 'uikit';

import {
  FAQAccordeon,
  FriendsTable,
  HeaderImage
} from 'components/Refer/partials';

import { MOCK_FRIENDS } from 'utils/mockData/referals';

export default function Refer() {
  const { t } = useTranslation();
  const { getAffiliateUrl } = useBranchDeepLink();

  useEffect(() => {
    const fetchAffiliateUrl = async () => {
      try {
        const url = await getAffiliateUrl();
        console.log('getAffiliateUrl', url);
      } catch (error) {
        console.error('Error fetching affiliate URL:', error);
      }
    };

    fetchAffiliateUrl();
  }, []);

  return (
    <ScrollContainer>
      <Container className="p-0 pb-8">
        <HeaderImage />
        <View className="w-full gap-y-4 mt-1">
          <Text className="text-center px-6">{t('referAFriend.linkText')}</Text>
          <View className="px-4 py-1 bg-gray-1 self-center rounded-full flex-row items-center">
            <Text className="text-center mr-2 underline">
              {'https://agape-app.app.link/12345678'}
            </Text>
            <ButtonIcon icon="content-copy" />
          </View>

          <Text className="text-center text-gray-3">
            {t('referAFriend.buttonsText')}
          </Text>
          <View className="flex-row justify-center gap-x-3">
            <Button
              label={'Compartilhar'}
              variant="primary"
              icon={'share-variant'}
              size="small"
            />
            <Button
              label={'WhatsApp'}
              variant="success"
              icon={'whatsapp'}
              size="small"
            />
          </View>
          <FAQAccordeon />
          <FriendsTable items={MOCK_FRIENDS} />
        </View>
      </Container>
    </ScrollContainer>
  );
}
