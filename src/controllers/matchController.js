import boom from 'boom';
import mongoose from 'mongoose';
import Match from '../models/matchModel.js';
import Message from '../models/messageModel.js';
import { removeFolder } from './storageController.js';

export const addMatch = async (req, reply) => {
  try {
    let { userId, itemId } = req.body;
    userId = mongoose.Types.ObjectId(userId);
    itemId = mongoose.Types.ObjectId(itemId);

    // console.log('>>>> match saving', userId, itemId);

    const match = await Match.create({
      match: [userId, itemId],
      createdAt: new Date(),
      lastMessage: {
        text: '',
        createdAt: new Date(),
      },
    });
    // console.log('match', match);
    return match;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const removeMatch = async (req, reply) => {
  try {
    const { _id } = req.params;
    const deletedMatch = await onRemoveMatch(_id);
    return deletedMatch;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const onRemoveMatch = async matchId => {
  try {
    const removeFiles = await removeFolder(`chat/${matchId}/`);
    matchId = mongoose.Types.ObjectId(matchId);
    const deletedMessages = await Message.deleteMany({
      conversationId: matchId,
    });
    const deletedMatch = await Match.deleteOne({ _id: matchId });
    return { deletedMessages, deletedMatch, removeFiles };
  } catch (err) {
    throw boom.boomify(err);
  }
};
export const getByUserId = async (req, reply) => {
  try {
    let userId = req.params.userId;
    userId = mongoose.Types.ObjectId(userId);
    const pipeline = [
      { $match: { match: userId } },
      { $unwind: '$match' },
      { $match: { match: { $ne: userId } } },

      //procura dados do usuário
      {
        $lookup: {
          from: 'users',
          localField: 'match',
          foreignField: '_id',
          as: 'userDetails',
        },
      },

      // poe likes como campo do objeto
      {
        $addFields: { userData: { $arrayElemAt: ['$userDetails', 0] } },
      },

      // define que campos devolver
      {
        $project: {
          lastMessage: 1,
          'userData._id': 1,
          'userData.name': 1,
          'userData.profileImage': { $first: '$userData.profile.images' },
        },
      },
      { $sort: { 'lastMessage.createdAt': -1 } },
    ];

    const matches = await Match.aggregate(pipeline);
    return matches;
  } catch (err) {
    throw boom.boomify(err);
  }
};
