import moment from 'moment';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Container,
  Text,
  Image,
  ScrollContainer,
  ButtonIcon,
  Button,
  Accordion,
  BadgeCounter,
  Icon,
} from 'uikit';

const MOCK_FRIENDS = [
  {
    _id: '0',
    name: 'Emily',
    date: new Date('2023-05-19'),
    day: true,
    week: true,
    profilePic: 'https://source.unsplash.com/featured/?young-woman',
  },
  {
    _id: '1',
    name: 'João',
    date: new Date('2023-05-23'),
    day: true,
    week: false,
    profilePic: 'https://source.unsplash.com/featured/?young-man2',
  },
  {
    _id: '2',
    name: 'Maria',
    date: new Date('2023-05-24'),
    day: true,
    week: false,
    profilePic: 'https://source.unsplash.com/featured/?young-woman3',
  },
  {
    _id: '3',
    name: 'Pedro',
    date: new Date('2023-05-27'),
    day: true,
    week: true,
    profilePic: 'https://source.unsplash.com/featured/?young-man',
  },
];

const screenHeight = Dimensions.get('screen').height;
const screeWidth = Dimensions.get('screen').width;

export default function Refer() {
  const { t } = useTranslation();
  const [showAccordion, setShowAccordion] = useState<null | number>(null);
  const { top } = useSafeAreaInsets();

  return (
    <ScrollContainer>
      <Container className="p-0 pb-8">
        {/* styled photo + title */}
        <Text
          className="text-success text-center absolute w-full"
          size="h3"
          bold
          style={{ top }}
        >
          {t('referAFriend.title')}
        </Text>
        <View
          className="rounded-b-full overflow-hidden absolute -z-10"
          style={{
            width: screeWidth * 2,
            right: -screeWidth / 2,
            height: screenHeight,
            top: -screenHeight / 2,
          }}
        >
          <Image
            source={require('@assets/images/onboarding-image2.jpg')}
            className="bottom-0 absolute"
            style={{
              height: screenHeight / 2,
              width: screeWidth,
              right: screeWidth / 2,
            }}
          />
          <View className="absolute w-full h-full bg-black opacity-40 z-10" />
        </View>
        <View style={{ height: screenHeight / 2, marginTop: -top }} />
        {/* main content */}
        <View className="w-full gap-y-4 mt-1">
          <Text className="text-center">{t('referAFriend.linkText')}</Text>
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
          {/* faq accordion */}
          <View className="bg-gray-1">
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
          {/* friends */}
          <View className="p-2">
            <View className="flex-row px-4 py-1">
              <Text size="h4" bold className="text-gray-3 mr-auto">
                {t('referAFriend.friends.title')}
              </Text>
              <View className="w-12 justify-center">
                <BadgeCounter
                  variant="success"
                  label={t('referAFriend.friends.day')}
                />
              </View>
              <View className="w-12  justify-center">
                <BadgeCounter
                  variant="warning"
                  label={t('referAFriend.friends.week')}
                />
              </View>
            </View>
            {MOCK_FRIENDS.map(item => (
              <View key={item._id} className="flex-row p-2 items-center pl-4">
                <Image
                  source={{ uri: item.profilePic }}
                  className="w-12 h-12 rounded-full"
                />
                <View className="mr-auto ml-2">
                  <Text bold>{item.name}</Text>
                  <Text size="h7" className="text-gray-3">
                    {moment(item.date).format('DD/MM/YY')}
                  </Text>
                </View>
                <View className="w-12  justify-center">
                  {item.day && <Icon name="check" />}
                </View>
                <View className="w-12  justify-center">
                  {item.week && <Icon name="check" />}
                </View>
              </View>
            ))}
          </View>
        </View>
      </Container>
    </ScrollContainer>
  );
}
