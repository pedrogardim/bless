import { t } from 'i18next';
import { authRequest } from './http';
import { sendPushNotification } from './notificationsUtils';
import { User } from 'types/user';
import { RelationType } from 'types/relations';

export const saveRelation = async (
  userId: string,
  itemId: string,
  type: RelationType
) => {
  try {
    const res = await authRequest(
      'relations',
      {
        userId,
        itemId,
        type
      },
      'POST'
    );
  } catch (err) {
    throw new Error(err);
  }
};

export const saveMatch = async (
  user: User,
  targetUserId: string,
  isInstant?: boolean
) => {
  try {
    const response = await authRequest(
      'matches',
      {
        userId: user._id,
        itemId: targetUserId,
        isInstant
      },
      'POST'
    );
    // await dispatch(loadMatches(user._id));

    await sendPushNotification({
      receiverId: targetUserId,
      title: t('notification.newBless.title'),
      text: `${user.profile.firstName} ${t(
        'notification.newBless.areNowConnected'
      )}`,
      data: {
        type: 'match',
        conversationId: response.data._id,
        userData: user
      }
    });

    return response.data._id;
  } catch (err) {
    throw new Error(err);
  }
};

export const getRelationBack = async (userId: string, targetUserId: string) => {
  try {
    const response = await authRequest(
      `relations/getRelationBack/${userId}/${targetUserId}`
    );
    return response.data;
  } catch (err) {
    throw new Error(err);
  }
};

export const undoRelation = async (
  userId: string,
  itemId: string,
  matchId: string
) => {
  try {
    const response = await authRequest(
      'relations/undoRelation',
      { userId, itemId, matchId },
      'PUT'
    );
  } catch (err) {
    throw new Error(err);
  }
};

export const removeMatch = async (
  matchId: string,
  sourceUser: string,
  targetUser: string
) => {
  try {
    const response = await authRequest(
      `matches/${matchId}`,
      { sourceUser, targetUser },
      'DELETE'
    );
    return response.data._id;
  } catch (err) {
    throw new Error(err);
  }
};
