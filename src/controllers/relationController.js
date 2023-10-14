import boom from 'boom';
import mongoose from 'mongoose';
import Relation from '../models/relationModel.js';
import { updateUserActivity } from './userController.js';
import { onRemoveMatch } from './matchController.js';
import { checkAndRewardAffiliate } from './rewardController.js';

export const getRelations = async (req, res) => {
  try {
    let { userId, type } = req.params;
    const { limit, skip } = req.query;

    const typeQuery = {
      'swipes.type': type === 'like' ? { $in: ['like', 'superlike'] } : type,
    };

    userId = mongoose.Types.ObjectId(userId);

    const relations = await Relation.aggregate([
      { $match: { _id: userId } },
      { $unwind: '$swipes' },
      { $match: typeQuery },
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
        $match: {
          userData: { $exists: true },
        },
      },
      {
        $lookup: {
          from: 'matches',
          let: { userId: '$userData._id' },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $in: ['$$userId', '$match'] },
                    { $in: [userId, '$match'] },
                  ],
                },
              },
            },
          ],
          as: 'matches',
        },
      },
      {
        $match: {
          matches: [],
        },
      },
      {
        $project: {
          _id: 0,
          type: 1,
          matches: 1,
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

    checkAndRewardAffiliate('firstLikeReceived', itemId);

    updateUserActivity(userId);

    return relation;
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

export const getReceivedLikes = async (req, res) => {
  try {
    let { userId } = req.params;

    userId = mongoose.Types.ObjectId(userId);

    const relatedUsers = await Relation.findOne({ _id: userId });

    let swipes = [];
    if (relatedUsers !== null) {
      const relatedUsers2 = relatedUsers.toObject();
      swipes = relatedUsers2.swipes.map(swipe => swipe.uid);
    }

    const likes = await Relation.aggregate([
      { $unwind: '$swipes' },
      {
        $match: {
          $and: [
            {
              'swipes.uid': userId,
              'swipes.type': { $in: ['like', 'superlike'] },
            },
          ],
        },
      },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'userDetails',
        },
      },
      {
        $addFields: {
          userData: { $arrayElemAt: ['$userDetails', 0] },
          relation: '$swipes',
        },
      },
      {
        $match: {
          userData: { $exists: true },
        },
      },
      {
        $lookup: {
          from: 'matches',
          let: { userId: '$userData._id' },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $in: ['$$userId', '$match'] },
                    { $in: [userId, '$match'] },
                  ],
                },
              },
            },
          ],
          as: 'matches',
        },
      },
      {
        $match: {
          matches: [],
        },
      },
      {
        $project: {
          _id: 1,
          createdAt: '$swipes.createdAt',
          relation: 1,
          'userData._id': 1,
          'userData.name': '$userData.profile.firstName',
          'userData.profileImage': {
            $arrayElemAt: ['$userData.profile.images', 0],
          },
        },
      },
    ]);

    return likes;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const switchRelationType = async (req, res) => {
  try {
    let { relationId, userId, newType } = req.body;
    const relation = await onSwitchRelationType({
      relationId,
      userId,
      newType,
    });
    return relation;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const onSwitchRelationType = async ({ relationId, userId, newType }) => {
  try {
    relationId = mongoose.Types.ObjectId(relationId);
    userId = mongoose.Types.ObjectId(userId);

    const relation = await Relation.updateOne(
      { _id: relationId, 'swipes.uid': userId },
      { $set: { 'swipes.$.type': newType } },
      { upsert: true },
    );
    updateUserActivity(userId);
    return relation;
  } catch (err) {
    throw boom.boomify(err);
  }
};
