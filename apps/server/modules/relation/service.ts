import mongoose from "mongoose";
import Relation from "./model";
import User from "../user/model";
import Match from "../match/model";
import { checkAndRewardAffiliate } from "../../src/controllers/rewardController";
import { SaveRelationInput } from "@bless/types/relation/schema";
import { deleteMatch, saveMatch } from "../match/service";
import { sendExpoPushNotification } from "../notification/service";
import { checkAndUpdateEnergy } from "../energy/service";
import { isUserGold } from "../user/service";
import { t } from "../../assets/translations";

export const listRelations = async (userId: string, type: string, limit?: number, skip?: number) => {
  const typeQuery = {
    "swipes.type": type === "like" ? { $in: ["like", "superlike"] } : type,
  };

  const userIdO = new mongoose.Types.ObjectId(userId);

  const relations = await Relation.aggregate([
    { $match: { _id: userIdO } },
    { $unwind: "$swipes" },
    { $match: typeQuery },
    {
      $lookup: {
        from: "users",
        localField: "swipes.uid",
        foreignField: "_id",
        as: "userDetails",
      },
    },
    {
      $addFields: {
        type: "$swipes.type",
        createdAt: "$swipes.createdAt",
        userData: { $arrayElemAt: ["$userDetails", 0] },
      },
    },
    {
      $match: {
        userData: { $exists: true },
      },
    },
    {
      $lookup: {
        from: "matches",
        let: { userId: "$userData._id" },
        pipeline: [
          {
            $match: {
              $expr: {
                $and: [{ $in: ["$$userId", "$match"] }, { $in: [userIdO, "$match"] }],
              },
            },
          },
        ],
        as: "matches",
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
        "userData._id": 1,
        "userData.name": 1,
        "userData.profileImage": { $first: "$userData.profile.images" },
      },
    },
    { $sort: { createdAt: -1 } },
    { $skip: skip ? skip : 0 },
    { $limit: limit ? limit : 10 },
  ]);
  return relations || [];
};

export const saveRelation = async (
  userId: string,
  itemId: string,
  type: SaveRelationInput["type"],
) => {
  const user = await User.findById(userId);
  if (!user) return {};
  const userOid = new mongoose.Types.ObjectId(userId);
  const itemOid = new mongoose.Types.ObjectId(itemId);

  const { blocked, energyLeft } = await checkAndUpdateEnergy(user, type);
  if (blocked) return { blocked };

  const relation = await Relation.findOne({ _id: userOid, "swipes.uid": itemOid });

  const current = relation?.swipes.find((swipe) => swipe.uid.toString() === itemId);

  await User.updateOne({ _id: userId }, { $pull: { recommendations: itemId } });

  if (current?.type === type) return {};

  if (current) {
    await Relation.updateOne(
      { _id: userOid, "swipes.uid": itemOid },
      {
        $set: {
          "swipes.$.type": type,
          "swipes.$.createdAt": new Date(),
        },
      },
      { upsert: true },
    );
  } else {
    await Relation.updateOne(
      { _id: userOid },
      {
        $push: {
          swipes: { uid: itemOid, type, createdAt: new Date() },
        },
      },
      { upsert: true },
    );
  }

  checkAndRewardAffiliate("firstLikeReceived", itemId);

  if (type === "like") {
    const relationBack = await getRelationBack(itemId, userId);

    sendExpoPushNotification({
      receiverId: itemId,
      title: user?.profile.firstName,
      text: t(user?.language)["notifications"]["like"],
      data: {
        type: "likeReceived",
        conversationId: null,
        userData: user,
      },
    });

    if (relationBack === "like" || relationBack === "superlike") {
      const match = await saveMatch(userId, { itemId, isInstant: false });
      return { likeBack: true, matchId: match._id, energyLeft };
    }
  }

  if (type === "superlike") {
    // TODO: Check user gold
    await Relation.updateOne(
      { _id: itemOid },
      {
        $push: {
          swipes: { uid: userOid, type, createdAt: new Date() },
        },
      },
      { upsert: true },
    );

    const match = await saveMatch(userId, { itemId, isInstant: false });

    sendExpoPushNotification({
      receiverId: itemId,
      title: user?.profile.firstName,
      text: t(user?.language)["notifications"]["superlike"],
      data: {
        type: "likeReceived",
        conversationId: null,
        userData: user,
      },
    });

    return { likeBack: true, matchId: match._id, energyLeft };
  }

  return { likeBack: false, matchId: null, energyLeft };
};

export const getRelationBack = async (userId: string, itemId: string) => {
  const relation = await Relation.findOne(
    {
      $and: [
        { _id: new mongoose.Types.ObjectId(userId) },
        { "swipes.uid": new mongoose.Types.ObjectId(itemId) },
      ],
    },
    {
      "swipes.type": 1,
      _id: 0,
    },
  );
  return relation?.swipes[0]?.type;
};

export const undoRelation = async (userId: string, itemId: string) => {
  const isGold = await isUserGold(userId);
  if (!isGold) return { blocked: true };

  const relation = await Relation.updateOne(
    { _id: new mongoose.Types.ObjectId(userId) },
    { $pull: { swipes: { uid: new mongoose.Types.ObjectId(itemId) } } },
  );

  await User.updateOne({ _id: userId }, { $push: { recommendations: itemId } });

  // Check match existance
  const match = await Match.findOne({ match: { $all: [userId, itemId] } });
  if (match) await deleteMatch(match._id.toString(), userId, itemId);

  return { ...relation, blocked: false };
};

export const getReceivedLikes = async (userId: string) => {
  const userIdO = new mongoose.Types.ObjectId(userId);

  const likes = await Relation.aggregate([
    { $unwind: "$swipes" },
    {
      $match: {
        $and: [
          {
            "swipes.uid": userIdO,
            "swipes.type": { $in: ["like"] },
          },
        ],
      },
    },
    {
      $lookup: {
        from: "users",
        localField: "_id",
        foreignField: "_id",
        as: "userDetails",
      },
    },
    {
      $addFields: {
        userData: { $arrayElemAt: ["$userDetails", 0] },
        relation: "$swipes",
      },
    },
    {
      $match: {
        userData: { $exists: true },
      },
    },
    {
      $lookup: {
        from: "matches",
        let: { userId: "$userData._id" },
        pipeline: [
          {
            $match: {
              $expr: {
                $and: [{ $in: ["$$userId", "$match"] }, { $in: [userIdO, "$match"] }],
              },
            },
          },
        ],
        as: "matches",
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
        createdAt: "$swipes.createdAt",
        relation: 1,
        "userData._id": 1,
        "userData.name": "$userData.profile.firstName",
        "userData.profileImage": {
          $arrayElemAt: ["$userData.profile.images", 0],
        },
      },
    },
  ]);

  return likes;
};

export const switchRelationType = async (relationId: string, userId: string, newType: string) => {
  const relationIdO = new mongoose.Types.ObjectId(relationId);
  const userIdO = new mongoose.Types.ObjectId(userId);
  const relation = await Relation.updateOne(
    { _id: relationIdO, "swipes.uid": userIdO },
    { $set: { "swipes.$.type": newType } },
    { upsert: true },
  );
  return relation;
};

export const onSwitchRelationType = async (relationId: string, userId: string, newType: string) => {
  const relationIdO = new mongoose.Types.ObjectId(relationId);
  const userIdO = new mongoose.Types.ObjectId(userId);
  const relation = await Relation.updateOne(
    { _id: relationIdO, "swipes.uid": userIdO },
    { $set: { "swipes.$.type": newType } },
    { upsert: true },
  );
  return relation;
};
