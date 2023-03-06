import Report from '../models/reportModel.js';
import { onRemoveMatch } from './matchController.js';

export const reportUser = async (req, res) => {
  const { targetId, reporterId, message, matchId } = req.body;
  const report = await Report.create({
    targetId,
    reporterId,
    message,
    createdAt: new Date(),
  });
  if (matchId) {
    await onRemoveMatch(matchId);
  }
  return report;
};
