import React from 'react';
import { Dimensions, View } from 'react-native';
import { useRouter } from 'expo-router';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import useEnergy from '@hooks/useEnergy';
import { birthdayToYearAge } from '@utils';
import {
  Container,
  Text,
  Image,
  ScrollContainer,
  ConnectButton,
  StatusTag,
  UserStatus,
  UserBadge,
  TagCloud,
  TextLink,
  ButtonIcon,
} from 'uikit';

const MOCK_USER = {
  _id: '6444d1471a7adf2066113a53',
  name: 'Liliany',
  profile: {
    moreAboutMe: {
      church: ['evangelical'],
      education: [],
      civilStatus: ['single'],
      children: ['no_children'],
      drink: ['no'],
    },
    images: [
      'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/1858175/pexels-photo-1858175.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/1587009/pexels-photo-1587009.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/1090387/pexels-photo-1090387.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/227294/pexels-photo-227294.jpeg?auto=compress&cs=tinysrgb&w=1600',
    ],
    interests: [
      'zumbaOrDanceFitness',
      'hiking',
      'christianity',
      'italian',
      'spanish',
      'swimming',
    ],
    birthday: '2000-11-13T05:34:04.000Z',
    gender: 'female',
    place: 'Hortolândia',
    faithDescription: 'Evangélica',
    bio: 'Uma menina bastante caseira carinhosa romântica apaixonada por gatos e bastante família...😍Não possuo filhos e nunca fui casada adoro coisa simples ',
  },
  plan: 'gold',
  distance_in_meters: 1034.905235952,
  affinity: 0.8,
  connectedAt: new Date(),
  isOnline: false,
};

export default function UserProfile() {
  const router = useRouter();

  const screenHeight = Dimensions.get('screen').height;
  const { t } = useTranslation();
  const { updateEnergy } = useEnergy();

  return (
    <>
      <ScrollContainer>
        <Container safeArea="none" className="p-0 h-full">
          <Image
            source={{ uri: MOCK_USER.profile.images[0] }}
            style={[{ height: screenHeight / 2 }]}
          />
          <ButtonIcon
            className="absolute top-6 right-4"
            icon="close"
            variant="primary"
            size="small"
            onPress={router.back}
          />
          <View
            className={classNames(
              'flex-row items-center justify-center gap-x-6 -top-20 z-[2]',
            )}
          >
            <ConnectButton
              type="dislike"
              onPress={() => {
                //TODO: implementar link e logica correta na integração
                updateEnergy('dislike');
                router.back();
              }}
            />
            <ConnectButton
              type="like"
              size="large"
              onPress={() => {
                //TODO: implementar link e logica correta na integração
                updateEnergy('like');
                router.push('/modal/match');
              }}
            />
            <ConnectButton
              type="instant"
              onPress={() => {
                //TODO: implementar link e logica correta na integração
                router.push('/modal/paywall');
              }}
            />
          </View>
          <View
            className={classNames(
              'rounded-t-[30px] overflow-hidden bg-background',
              '-top-32 pt-16 h-full',
              'p-4 pt-14',
              'items-center',
            )}
          >
            <View
              className={classNames('flex-row justify-center gap-x-4', 'mb-2')}
            >
              <StatusTag variant="affinity" label={MOCK_USER.affinity * 100} />
              <StatusTag
                variant="distance"
                label={Math.floor(MOCK_USER.distance_in_meters / 1000) + 'km'}
              />
            </View>
            <Text size="h7" className="text-gray-3">
              {`${t(
                'userDetails.connectedAt',
              )} ${MOCK_USER.connectedAt.toLocaleDateString('pt-BR')}`}
            </Text>
            <View className="my-4 items-start w-full">
              <UserStatus showLabel isOnline={MOCK_USER.isOnline} />
              <View className="flex-row items-center">
                <Text size="h2" bold>
                  {MOCK_USER.name},{' '}
                  {birthdayToYearAge(MOCK_USER.profile.birthday)}
                </Text>
                {MOCK_USER.plan === 'gold' && <UserBadge className="m-2" />}
              </View>
              <Text size="h6" className="text-gray-3" numberOfLines={3}>
                {MOCK_USER.profile.bio}
              </Text>
            </View>
            <TagCloud
              options={MOCK_USER.profile.interests.map(tag => ({
                value: tag,
                label: t(`MyInterests.${tag}`),
              }))}
            />
            <Text size="h7" className="text-gray-3 mt-2 mb-4">
              {t('userDetails.commonInterrests')}
            </Text>
            <View className="flex-row flex-wrap gap-2">
              {MOCK_USER.profile.images
                .slice(1, MOCK_USER.profile.images.length)
                .map(image => (
                  <Image
                    key={image}
                    source={{ uri: image }}
                    className="flex-1 min-w-[26%]  aspect-square"
                    // max-w-[32%]
                  />
                ))}
            </View>
            <View className="flex-row mt-4 w-full justify-between px-4">
              <TextLink label="Bloquear usuário" className="text-gray-3" />
              <TextLink label="Denunciar usuário" className="text-gray-3" />
            </View>
          </View>
        </Container>
      </ScrollContainer>
    </>
  );
}
