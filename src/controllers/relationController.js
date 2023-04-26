import boom from 'boom';
import mongoose from 'mongoose';
import Relation from '../models/relationModel.js';
import { updateUserActivity } from './userController.js';
import { getDailySwipesLimit } from './settingsController.js';
import { onRemoveMatch } from './matchController.js';

export const getRelations = async (req, res) => {
  try {
    let { userId } = req.params;
    const { limit, skip } = req.query;

    userId = mongoose.Types.ObjectId(userId);

    const relations = await Relation.aggregate([
      { $match: { _id: userId } },
      { $unwind: '$swipes' },

      {
        $lookup: {
          from: 'users',
          localField: 'swipes.uid',
          foreignField: '_id',
          as: 'userDetails',
        },
      },
      {
        $addFields: {
          type: '$swipes.type',
          createdAt: '$swipes.createdAt',
          userData: { $arrayElemAt: ['$userDetails', 0] },
        },
      },

      {
        $project: {
          _id: 0,
          type: 1,
          createdAt: 1,
          'userData._id': 1,
          'userData.name': 1,
          'userData.profileImage': { $first: '$userData.profile.images' },
        },
      },
      { $sort: { createdAt: -1 } },
      { $skip: skip ? parseInt(skip) : 0 },
      { $limit: limit ? parseInt(limit) : 10 },
    ]);
    return relations || [];
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const removeRelations = async (req, res) => {
  try {
    let { userId } = req.params;

    userId = mongoose.Types.ObjectId(userId);

    const relation = await Relation.findOneAndDelete({ _id: userId });
    return relation?.swipes || [];
  } catch (err) {
    throw boom.boomify(err);
  }
};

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
