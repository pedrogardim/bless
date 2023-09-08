import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import useEnergy from './useEnergy';

import { RootState } from 'types/store';

import { removeRecommendation } from 'store/recommendationsSlice';

import {
  saveRelation,
  saveMatch,
  getRelationBack,
  undoRelation,
  removeMatch
} from 'utils/relationUtils';
import { sendPushNotification } from 'utils/notificationsUtils';

const useRelation = () => {
  const dispatch = useDispatch();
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

    dispatch(removeRecommendation(targetUserId));

    setIsSaving(false);

    if (relationBack === 'like') {
      const matchId = await saveMatch(appUser, targetUserId);

      router.replace({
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

    return true;
  };

  const onDislike = async (targetUserId: string) => {
    const energyLeft = updateEnergy('dislike');
    if (energyLeft < 0) return;
    await saveRelation(appUser._id, targetUserId, 'dislike');
    dispatch(removeRecommendation(targetUserId));
    return true;
  };

  const onInstantConnect = async (targetUserId: string) => {
    setIsSaving(true);

    await saveRelation(appUser._id, targetUserId, 'superlike');
    await saveRelation(targetUserId, appUser._id, 'superlikeReceived');

    const matchId = await saveMatch(appUser, targetUserId, true);

    setIsSaving(false);

    router.replace({
      pathname: '/modal/match',
      params: { userProfileId: targetUserId, matchId }
    });

    return true;
  };

  const onUndo = async (targetUserId: string) => {
    await undoRelation(appUser._id, targetUserId, '');
    return true;
  };

  const onMatchRemove = async (matchId: string, targetUser: string) => {
    await removeMatch(matchId, appUser._id, targetUser);
    return true;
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
