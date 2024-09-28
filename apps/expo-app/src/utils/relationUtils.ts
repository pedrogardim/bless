import { authRequest } from './http';

//TODO: Refactor to TRPC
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
