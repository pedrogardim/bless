import Report from '../models/reportModel.js';
import Match from '../models/matchModel.js';

export const reportUser = async (req, res) => {
  const { targetId, reporterId, message, matchId } = req.body;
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
