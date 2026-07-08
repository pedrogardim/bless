import { FC, ReactNode, useState } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { Modal } from 'uikit';
import { LoadingIndicator } from 'components/LoadingIndicator';

import useActionBarScroll from './useActionBarScroll';

import { useLazyGetUserMatchesQuery } from 'store/matchApi';
import {
    useLazyGetDislikesQuery,
    useLazyGetLikesQuery,
    useLazyGetReceivedLikesQuery
} from 'store/relationApi';

import { useTranslation } from 'react-i18next';
import SwipeScreenButtons from 'modules/recommendation/components/CardDeck/partials/SwipeScreenButtons';
import useRelation from 'modules/relation/application/useRelation';
import { useRecommendations } from 'modules/recommendation/application/useRecommendations';
import { trpc } from 'modules/common/trpc';
import { useCurrentUser } from 'modules/user/useCurrentUser';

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
    const appUser = useCurrentUser();
    const { screen, matchId, relationType } = useLocalSearchParams();
    const { onLike, onDislike, onInstantLike, onMatchRemove, isLoading } =
        useRelation();
    const { removeRecommendation } = useRecommendations();

    const screenType = screen as ScreenType;

    const { scrollHandler, actionBarStyle } = useActionBarScroll();

    const [refetchMatches] = useLazyGetUserMatchesQuery();
    const [refetchDislikes] = useLazyGetDislikesQuery();
    const [refetchLikes] = useLazyGetLikesQuery();
    const [refetchReceivedLikes] = useLazyGetReceivedLikesQuery();

    const { data: userProfile } = trpc.user.getProfile.useQuery({
        id: itemId as string,
        targetId: appUser._id as string
    });

    const [instantBlockModal, setInstantBlockModal] = useState(false);
    const [openDeleteMatchModal, setOpenDeleteMatchModal] = useState(false);

    const refetchCurrentScreen = {
        likes: refetchLikes,
        dislikes: refetchDislikes,
        likesReceived: refetchReceivedLikes,
        matches: refetchMatches,
        discover: () => { }
    }[screenType];

    const handleDislikePress = async () => {
        if (screenType === 'matches') {
            setOpenDeleteMatchModal(true);
        } else {
            const { blocked } = await onDislike(itemId);
            if (blocked) return;
            removeRecommendation(itemId);
            refetchCurrentScreen(appUser._id);
            router.back();
        }
    };

    const handleLikePress = async () => {
        const { blocked, likeBack } = await onLike(itemId);
        if (blocked) return;
        removeRecommendation(itemId);
        refetchCurrentScreen(appUser._id);
        if (!likeBack) router.back();
    };

    const handleInstantLikePress = async () => {
        if (userProfile.preferences.blockInstant) return setInstantBlockModal(true);

        const { blocked } = await onInstantLike(itemId);
        if (blocked) return;
        removeRecommendation(itemId);
        refetchCurrentScreen(appUser._id);
    };

    const handleDeleteMatch = async () => {
        await onMatchRemove(matchId as string, appUser._id, itemId as string);
        setOpenDeleteMatchModal(false);
        router.back();
    };

    const dislikeDisabled = screenType === 'dislikes';
    const likeDisabled = screenType === 'likes' || screenType === 'matches';
    const instantLikeDisabled =
        screenType === 'matches' ||
        screenType === 'likesReceived' ||
        relationType === 'superlike';
    return (
        <>
            {isLoading && <LoadingIndicator />}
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
                    <View className="flex-row items-center justify-center pb-4">
                        <SwipeScreenButtons
                            variant="filled"
                            isSwiper={false}
                            actions={{
                                dislike: handleDislikePress,
                                like: handleLikePress,
                                undo: () => { },
                                superlike: handleInstantLikePress
                            }}
                            disabledActions={{
                                dislike: dislikeDisabled,
                                like: likeDisabled,
                                undo: false,
                                superlike: instantLikeDisabled
                            }}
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
                    onPress: handleDeleteMatch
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
