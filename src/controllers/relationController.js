import boom from 'boom';
import mongoose from 'mongoose';
import Relation from '../models/relationModel.js';
import { updateUserActivity } from './userController.js';
import { getDailySwipesLimit } from './settingsController.js';
import { onRemoveMatch } from './matchController.js';

export const getRelationBack = async (req, res) => {
  try {
    let { userId, targetUserId } = req.params;

    userId = mongoose.Types.ObjectId(userId);
    targetUserId = mongoose.Types.ObjectId(targetUserId);

    const relation = await Relation.findOne(
      {
        $and: [{ _id: userId }, { 'swipes.uid': targetUserId }],
      },
      {
        'swipes.type': 1,
        _id: 0,
      },
    );
    return relation?.swipes[0]?.type;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const addRelation = async (req, res) => {
  try {
    let { userId, itemId, type } = req.body;
    userId = mongoose.Types.ObjectId(userId);
    itemId = mongoose.Types.ObjectId(itemId);

    const relation = await Relation.updateOne(
      { _id: userId },
      { $push: { swipes: { uid: itemId, type: type, createdAt: new Date() } } },
      { upsert: true },
    );
    updateUserActivity(userId);
    return relation;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const getFreeUserSwipesLeft = async userId => {
  const dayAgoDate = new Date(Date.now() - 24 * 3600 * 1000);
  try {
    const relation = await Relation.aggregate([
      { $match: { _id: userId } },
      { $unwind: '$swipes' },
      {
        $match: {
          'swipes.createdAt': { $gt: dayAgoDate },
        },
      },
      {
        $project: {
          _id: 0,
        },
      },
    ]);

    const swipesLeft = getDailySwipesLimit() - relation.length;
    return swipesLeft;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const undoRelation = async (req, res) => {
  try {
    let { userId, itemId, matchId } = req.body;
    userId = mongoose.Types.ObjectId(userId);
    itemId = mongoose.Types.ObjectId(itemId);

    const relation = await Relation.updateOne(
      { _id: userId },
      { $pull: { swipes: { uid: itemId } } },
    );

    if (matchId) {
      await onRemoveMatch(matchId);
    }

    return relation;
  } catch (err) {
    throw boom.boomify(err);
  }
};
