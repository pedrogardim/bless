import Report from "./model";
import Match from "../match/model";

export const reportUser = async (
  targetId: string,
  reporterId: string,
  message: string,
  matchId?: string,
) => {
  const report = await Report.create({
    targetId,
    reporterId,
    message,
    createdAt: new Date(),
    ...(matchId && { matchId }),
  });
  if (matchId) {
    await Match.deleteOne({ _id: matchId });
  }
  return report;
};
