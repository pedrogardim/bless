import mongoose, { PipelineStage } from "mongoose";
import Match from "./model";
import User from "../user/model";
import Message from "../message/model";
import { SaveMatchInput } from "@bless/types/match/schema";
import { energyActions } from "@bless/settings/energy";
import { switchRelationType } from "../relation/service";
import { deleteFolder } from "../storage/service";
import { checkAndRewardAffiliate } from "../reward/service";

export const saveMatch = async (userId: string, { itemId, isInstant }: SaveMatchInput) => {
  const match = await Match.create({
    match: [new mongoose.Types.ObjectId(userId), new mongoose.Types.ObjectId(itemId)],
    createdAt: new Date(),
    lastMessage: {
      text: "",
      createdAt: new Date(),
    },
    isInstant,
  });

  await User.updateMany(
    { _id: { $in: [userId, itemId] } },
    { $inc: { energyLevel: energyActions.newConnection.value } },
  );

  await checkAndRewardAffiliate("firstConnection", userId);
  await checkAndRewardAffiliate("firstConnection", itemId);

  return match;
};

export const resetUserMatches = async (userId: string) => {
  const userIdO = new mongoose.Types.ObjectId(userId);
  const pipeline: PipelineStage[] = [
    { $match: { match: userIdO } },
    { $unwind: "$match" },
    { $match: { match: { $ne: userIdO } } },
    {
      $project: {
        _id: 1,
        targetUserId: "$match",
      },
    },
  ];

  const userMatches = await Match.aggregate(pipeline);

  await Promise.all(
    userMatches.map((match) => deleteMatch(match._id, userId, match.targetUserId.toString())),
  );

  return userMatches;
};

export const deleteMatch = async (
  matchId: string,
  sourceUserId?: string,
  targetUserId?: string,
) => {
  const deletedMessages = await Message.find({
    conversationId: matchId,
  });
  await Message.deleteMany({
    conversationId: matchId,
  });
  const deletedMatch = await Match.findOneAndDelete({ _id: matchId });
  const removedFiles = await deleteFolder(`chat/${matchId}/`);
  if (sourceUserId && targetUserId) {
    await switchRelationType(sourceUserId, targetUserId, "dislike");
  }
  return { deletedMessages, deletedMatch, removedFiles };
};

export const getByUserId = async (userId: string) => {
  const userIdO = new mongoose.Types.ObjectId(userId);
  const pipeline: PipelineStage[] = [
    { $match: { match: userIdO } },
    { $unwind: "$match" },
    { $match: { match: { $ne: userIdO } } },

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
};
