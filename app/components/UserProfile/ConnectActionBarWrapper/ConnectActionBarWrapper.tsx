import { FC, ReactNode, useState } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Animated from 'react-native-reanimated';

import { ConnectButton, Modal } from 'uikit';
import { LoadingIndicator } from 'components/LoadingIndicator';

import useRelation from 'hooks/useRelation';
import useActionBarScroll from './useActionBarScroll';

import { useLazyGetUserMatchesQuery } from 'store/matchApi';
import {
  useLazyGetDislikesQuery,
  useLazyGetLikesQuery,
  useLazyGetReceivedLikesQuery
} from 'store/relationApi';

import { removeRecommendation } from 'store/recommendationsSlice';
import { useGetUserProfileQuery } from 'store/userApi';

import { RootState } from 'types/store';
import { useTranslation } from 'react-i18next';
import { isUserGold } from 'utils/planUtils';

type ScreenType =
  | 'discover'
  | 'matches'
  | 'likesReceived'
  | 'likes'
  | 'dislikes';
interface ConnectButtonBarProps {
  itemId: string;
  hideActionBar?: boolean;
  children: ReactNode;
}

const ConnectActionBarWrapper: FC<ConnectButtonBarProps> = ({
  itemId,
  hideActionBar = false,
  children
}) => {
  const { t } = useTranslation();
  const router = useRouter();
  const dispatch = useDispatch();
  const { appUser } = useSelector((state: RootState) => state.appUser);
  const { screen, matchId, relationType } = useLocalSearchParams();
  const {
    onLike,
    onDislike,
    onInstantConnect,
    onUndo,
    onMatchRemove,
    isSaving
  } = useRelation();

  const screenType = screen as ScreenType;

  const { scrollHandler, actionBarStyle } = useActionBarScroll();

  const [refetchMatches] = useLazyGetUserMatchesQuery();
  const [refetchDislikes] = useLazyGetDislikesQuery();
  const [refetchLikes] = useLazyGetLikesQuery();
  const [refetchReceivedLikes] = useLazyGetReceivedLikesQuery();

  const { data: userProfile, isLoading } = useGetUserProfileQuery({
    _id: itemId,
    targetId: appUser._id
  });

  const [instantBlockModal, setInstantBlockModal] = useState(false);
  const [openDeleteMatchModal, setOpenDeleteMatchModal] = useState(false);

  const refetchCurrentScreen = {
    likes: refetchLikes,
    dislikes: refetchDislikes,
    likesReceived: refetchReceivedLikes,
    matches: refetchMatches,
    discover: () => {}
  }[screenType];

  const handleDislikePress = async () => {
    let success;
    switch (screenType) {
      case 'matches':
        setOpenDeleteMatchModal(true);
        break;
      case 'likes':
        if (!isUserGold(appUser)) {
          router.push('/modal/paywall');
          return;
        }
        success = await onUndo(itemId);
      default:
        success = await onDislike(itemId);
        refetchCurrentScreen(appUser._id);
        refetchDislikes(appUser._id);
    }
    if (success) router.back();
  };

  const handleLikePress = async () => {
    let success;
    switch (screenType) {
      case 'dislikes':
        if (!isUserGold(appUser)) {
          router.push('/modal/paywall');
          return;
        }
        success = await onUndo(itemId);
      default:
        success = await onLike(itemId);
        refetchCurrentScreen(appUser._id);
        refetchLikes(appUser._id);
    }
    if (success) router.back();
  };

  const handleInstantLikePress = async () => {
    if (!isUserGold(appUser)) {
      router.push({
        pathname: '/modal/paywall',
        params: {
          title: t('connectActionBar.instantConnectFreeModal.title'),
          text: t('connectActionBar.instantConnectFreeModal.text')
        }
      });
      return;
    }

    if (userProfile.preferences.blockInstant) {
      setInstantBlockModal(true);
      return;
    }

    await onInstantConnect(itemId);
    if (screenType === 'discover') {
      dispatch(removeRecommendation(itemId));
    }
    refetchCurrentScreen(appUser._id);
  };

  const dislikeDisabled = screenType === 'dislikes';
  const likeDisabled = screenType === 'likes' || screenType === 'matches';
  const instantLikeDisabled =
    screenType === 'matches' ||
    screenType === 'likesReceived' ||
    relationType === 'superlike';
  return (
    <>
      {isSaving && <LoadingIndicator />}
      <Animated.ScrollView
        scrollEventThrottle={16}
        onScroll={scrollHandler}
        className="bg-background"
      >
        {children}
      </Animated.ScrollView>
      {itemId !== appUser._id && !hideActionBar && (
        <Animated.View
          className="absolute bottom-0 w-full p-4 rounded-t-[30px] bg-gray-2-60"
          style={actionBarStyle}
        >
          <View className="flex-row items-center justify-center gap-x-6">
            <ConnectButton
              type="dislike"
              disabled={dislikeDisabled}
              onPress={handleDislikePress}
            />
            <ConnectButton
              type="like"
              size="large"
              disabled={likeDisabled}
              onPress={handleLikePress}
            />
            <ConnectButton
              type="instant"
              disabled={instantLikeDisabled}
              onPress={handleInstantLikePress}
            />
          </View>
        </Animated.View>
      )}

      <Modal
        show={instantBlockModal}
        title={t('instantBlockModal.title')}
        text={t('instantBlockModal.text')}
        ctaSecondary={{
          label: t('ui.ok'),
          onPress: () => setInstantBlockModal(false)
        }}
      />

      <Modal
        show={openDeleteMatchModal}
        title={t('userDetails.deleteConectionModal.title')}
        text={t('userDetails.deleteConectionModal.text')}
        onClose={() => setOpenDeleteMatchModal(false)}
        ctaPrimary={{
          label: t('userDetails.deleteConectionModal.ctaLabel'),
          onPress: async () => {
            await onMatchRemove(matchId as string, itemId as string);
            refetchMatches(appUser._id);
            setOpenDeleteMatchModal(false);
            router.back();
          }
        }}
        ctaSecondary={{
          label: t('ui.cancel'),
          onPress: () => setOpenDeleteMatchModal(false)
        }}
        variant="warning"
      />
    </>
  );
};

export default ConnectActionBarWrapper;
