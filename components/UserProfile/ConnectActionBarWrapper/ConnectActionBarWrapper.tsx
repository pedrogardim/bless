import { FC, ReactNode } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { useDispatch } from 'react-redux';
import Animated from 'react-native-reanimated';

import { ConnectButton } from 'uikit';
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

type ScreenType =
  | 'discover'
  | 'matches'
  | 'likesReceived'
  | 'likes'
  | 'dislikes';
interface ConnectButtonBarProps {
  userId: string;
  itemId: string;
  children: ReactNode;
}

const ConnectActionBarWrapper: FC<ConnectButtonBarProps> = ({
  userId,
  itemId,
  children
}) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { screen, matchId } = useLocalSearchParams();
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

  const refetchCurrentScreen = {
    likes: refetchLikes,
    dislikes: refetchDislikes,
    likesReceived: refetchReceivedLikes,
    matches: refetchMatches,
    discover: () => {}
  }[screenType];

  const handleDislikePress = async () => {
    handleAnyPress();
    switch (screenType) {
      case 'matches':
        await onMatchRemove(matchId as string);
        refetchMatches(userId);
        break;
      case 'likes':
        await onUndo(itemId);
      default:
        await onDislike(itemId);
        refetchCurrentScreen(userId);
        refetchDislikes(userId);
    }
  };

  const handleLikePress = async () => {
    handleAnyPress();
    switch (screenType) {
      case 'dislikes':
        await onUndo(itemId);
      default:
        await onLike(itemId);
        refetchCurrentScreen(userId);
        refetchLikes(userId);
    }
  };

  const handleInstantLikePress = async () => {
    handleAnyPress();
    await onInstantConnect(itemId);
    refetchCurrentScreen(userId);
  };

  const handleAnyPress = () => {
    router.back();
    if (screenType === 'discover') {
      dispatch(removeRecommendation(itemId));
    }
  };

  const dislikeDisabled = screenType === 'dislikes';
  const likeDisabled = screenType === 'likes' || screenType === 'matches';
  const instantLikeDisabled =
    screenType === 'matches' || screenType === 'likesReceived';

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
    </>
  );
};

export default ConnectActionBarWrapper;
