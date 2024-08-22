import boom from "boom";
import mongoose from "mongoose";
import Match from "../../modules/match/model";
import User from "../../modules/user/model";
import Message from "../models/messageModel.js";
import { checkAndRewardAffiliate } from "./rewardController.js";
import { energyActions } from "../utils/energyActions.js";
import { onSwitchRelationType } from "./relationController.js";
import { deleteFolder } from "../../modules/storage/service";

export const addMatch = async (req, reply) => {
  try {
    let { userId, itemId, isInstant } = req.body;
    userId = mongoose.Types.ObjectId(userId);
    itemId = mongoose.Types.ObjectId(itemId);

    // console.log('>>>> match saving', userId, itemId);

    const match = await Match.create({
      match: [userId, itemId],
      createdAt: new Date(),
      lastMessage: {
        text: "",
        createdAt: new Date(),
      },
      ...(isInstant && { isInstant: true }),
    });

    await User.updateMany(
      { _id: { $in: [userId, itemId] } },
      { $inc: { energyLevel: energyActions.newConnection } }
    );

    checkAndRewardAffiliate("firstConnection", userId);
    checkAndRewardAffiliate("firstConnection", itemId);

    // console.log('match', match);
    return match;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const removeMatch = async (req, reply) => {
  try {
    const _id = mongoose.Types.ObjectId(req.params._id);
    const { sourceUser, targetUser } = req.body;
    const deletedMatch = await onRemoveMatch(_id, sourceUser, targetUser);
    return deletedMatch;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const resetUserMatches = async (req, reply) => {
  try {
    const userId = mongoose.Types.ObjectId(req.params.userId);
    const pipeline = [
      { $match: { match: userId } },
      { $unwind: "$match" },
      { $match: { match: { $ne: userId } } },
      {
        $project: {
          _id: 1,
        },
      },
    ];

    const userMatches = await Match.aggregate(pipeline);

    await Promise.all(userMatches.map((match) => onRemoveMatch(match._id)));

    // const deletedMatches = await onRemoveMatch(_id);

    return userMatches;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const onRemoveMatch = async (matchId, sourceUserId, targetUserId) => {
  try {
    const deletedMessages = await Message.find({
      conversationId: matchId,
    });
    await Message.deleteMany({
      conversationId: matchId,
    });
    const deletedMatch = await Match.findOneAndDelete({ _id: matchId });
    const removeFiles = await deleteFolder(`chat/${matchId}/`);
    await onSwitchRelationType({
      relationId: sourceUserId,
      userId: targetUserId,
      newType: "dislike",
    });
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
      { $unwind: "$match" },
      { $match: { match: { $ne: userId } } },

      //procura dados do usuário
      {
        $lookup: {
          from: "users",
          localField: "match",
          foreignField: "_id",
          as: "userDetails",
        },
      },

      // poe likes como campo do objeto
      {
        $addFields: { userData: { $arrayElemAt: ["$userDetails", 0] } },
      },

      // define que campos devolver
      {
        $project: {
          lastMessage: 1,
          isInstant: 1,
          createdAt: 1,
          "userData._id": 1,
          "userData.name": "$userData.profile.firstName",
          "userData.profileImage": { $first: "$userData.profile.images" },
        },
      },
      { $sort: { "lastMessage.createdAt": -1 } },
    ];

    const matches = await Match.aggregate(pipeline);
    return matches;
  } catch (err) {
    throw boom.boomify(err);
  }
};
