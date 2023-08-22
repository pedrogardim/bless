import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import useEnergy from './useEnergy';

import { RootState } from 'types/store';

import {
  saveRelation,
  saveMatch,
  getRelationBack,
  undoRelation,
  removeMatch
} from 'utils/relationUtils';
import { sendPushNotification } from 'utils/notificationsUtils';

const useRelation = () => {
  const { t } = useTranslation();
  const router = useRouter();

  const { appUser } = useSelector((state: RootState) => state.appUser);

  const [isSaving, setIsSaving] = useState(false);

  const { updateEnergy } = useEnergy();

  const onLike = async (targetUserId: string) => {
    const energyLeft = updateEnergy('like');
    if (energyLeft < 0) return;

    setIsSaving(true);

    await saveRelation(appUser._id, targetUserId, 'like');

    // verifica se targetUser deu like back
    const relationBack = await getRelationBack(targetUserId, appUser._id);

    setIsSaving(false);

    if (relationBack === 'like') {
      const matchId = await saveMatch(appUser, targetUserId);

      router.push({
        pathname: '/modal/match',
        params: { userProfileId: targetUserId, matchId }
      });

      return matchId;
    } else {
      //only send "like" push, if there is no match, to avoid double push
      await sendPushNotification({
        receiverId: targetUserId,
        title: appUser.profile.firstName,
        text: t('notification.liked'),
        data: {
          type: 'likeReceived',
          conversationId: null,
          userData: appUser
        }
      });
    }

    return null;
  };

  const onDislike = async (targetUserId: string) => {
    const energyLeft = updateEnergy('dislike');
    if (energyLeft < 0) return;
    await saveRelation(appUser._id, targetUserId, 'dislike');
  };

  const onInstantConnect = async (targetUserId: string) => {
    if (appUser.plan !== 'gold') {
      router.push('/modal/paywall');
      return;
    }

    setIsSaving(true);

    await saveRelation(appUser._id, targetUserId, 'superlike');
    await saveRelation(targetUserId, appUser._id, 'superlike');

    const matchId = await saveMatch(appUser, targetUserId);

    setIsSaving(false);

    router.push({
      pathname: '/modal/match',
      params: { userProfileId: targetUserId, matchId }
    });

    return matchId;
  };

  const onUndo = async (targetUserId: string) => {
    await undoRelation(appUser._id, targetUserId, '');
  };

  const onMatchRemove = async (matchId: string) => {
    await removeMatch(matchId);
    // refetchMatches();
  };

  const onBlock = () => {};

  return {
    onLike,
    onDislike,
    onInstantConnect,
    onUndo,
    onMatchRemove,
    onBlock,
    isSaving
  };
};
export default useRelation;
