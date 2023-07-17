import React from 'react';
import { Dimensions, View } from 'react-native';

import Animated, {
  Easing,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { useRouter } from 'expo-router';
import useEnergy from '@hooks/useEnergy';

import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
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

import { mockUser as MOCK_USER } from '@utils/mockData/mockUser';

const ConnectButtonBar = () => {
  const router = useRouter();
  const { updateEnergy } = useEnergy();
  return (
    <View className="flex-row items-center justify-center gap-x-6">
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
  );
};

export default function UserProfile() {
  const router = useRouter();
  const screenHeight = Dimensions.get('screen').height;
  const { t } = useTranslation();

  const scrollPosition = useSharedValue(0);
  const isScrolling = useSharedValue(false);
  const translateYButtonBar = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: event => {
      // console.log('scrollPosition.value', scrollPosition.value);
      if (scrollPosition.value > event.contentOffset.y && isScrolling.value) {
        translateYButtonBar.value = 0;
      } else if (
        scrollPosition.value < event.contentOffset.y &&
        isScrolling.value
      ) {
        translateYButtonBar.value = 150;
      }
      scrollPosition.value = event.contentOffset.y;
    },
    onBeginDrag: e => {
      isScrolling.value = true;
    },
    onEndDrag: e => {
      isScrolling.value = false;
    },
  });

  const actionBar = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: withTiming(translateYButtonBar.value, {
            duration: 750,
            easing: Easing.inOut(Easing.ease),
          }),
        },
      ],
    };
  });

  return (
    <>
      <Animated.ScrollView
        scrollEventThrottle={16}
        onScroll={scrollHandler}
        className="bg-background"
      >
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
              'rounded-t-[30px] bg-background',
              '-top-10 h-full',
              'p-4 pt-6',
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
              <View
                className={classNames(
                  'flex-row justify-center gap-x-4',
                  'mb-2',
                )}
              >
                {/* <StatusTag variant="connections" label="35 conexões" /> */}
                {/* <StatusTag variant="posts" label="12 posts" /> */}
              </View>
              <Text
                size="h6"
                className="text-gray-3 font-sans-italic"
                numberOfLines={3}
              >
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
            <View className="w-full">
              {/* <Text size="h6" className="text-gray-4 text-left mb-2">
                Posts recentes
              </Text>
              <View className="flex-row flex-wrap gap-2">
                {MOCK_USER.posts.map((post, index) => (
                  <Image
                    key={index}
                    source={{ uri: post.image }}
                    className="flex-1 min-w-[26%] aspect-square rounded-2xl"
                    // max-w-[32%]
                  />
                ))}
              </View> */}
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
            </View>
            <View className="flex-row mt-4 w-full justify-between px-4">
              <TextLink label="Bloquear usuário" className="text-gray-3" />
              <TextLink label="Denunciar usuário" className="text-gray-3" />
            </View>
          </View>
        </Container>
      </Animated.ScrollView>
      <Animated.View
        className="absolute bottom-0 w-full p-4 rounded-t-[30px] bg-gray-2-60"
        style={[actionBar]}
      >
        <ConnectButtonBar />
      </Animated.View>
    </>
  );
}
