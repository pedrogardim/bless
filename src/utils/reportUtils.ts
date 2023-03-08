import { authRequest } from './http';

type Report = {
  targetId: string;
  reporterId: string;
  message: string;
  matchId?: string;
};

export const reportUser = async ({
  targetId,
  reporterId,
  message,
  matchId,
}: Report) => {
  try {
    await authRequest(
      'report',
      { targetId, reporterId, message, ...(matchId && { matchId }) } as any,
      'POST',
    );
  } catch (err) {
    throw new Error(err);
  }
};
