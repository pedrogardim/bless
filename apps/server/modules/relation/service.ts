import mongoose from "mongoose";
import Relation from "./model";
import User from "../user/model";
import Match from "../match/model";
import { checkAndRewardAffiliate } from "../../src/controllers/rewardController";
import { onRemoveMatch } from "../../src/controllers/matchController";
import { SaveRelationInput } from "@bless/types/relation/schema";
import { saveMatch } from "../match/service";
import { sendExpoPushNotification } from "../../src/controllers/pushController";
import { checkAndUpdateEnergy } from "../energy/service";

export const saveRelation = async (
  userId: string,
  itemId: string,
  type: SaveRelationInput["type"]
) => {
  const user = await User.findById(userId);
  if (!user) return {};

  const { blocked, energyLeft } = await checkAndUpdateEnergy(user, type);
  if (blocked) return { blocked };

  await Relation.updateOne(
    { _id: userId },
    {
      $push: {
        swipes: { uid: new mongoose.Types.ObjectId(itemId), type, createdAt: new Date() },
      },
    },
    { upsert: true }
  );

  await User.updateOne({ _id: userId }, { $pull: { recommendations: itemId } });

  checkAndRewardAffiliate("firstLikeReceived", itemId);

  if (type === "like") {
    const relationBack = await getRelationBack(itemId, userId);

    if (relationBack === "like") {
      const match = await saveMatch(userId, { itemId, isInstant: false });
      return { likeBack: true, matchId: match._id, energyLeft };
    }

    sendExpoPushNotification({
      receiverId: itemId,
      title: user?.profile.firstName,
      text: "Alguém gostou de você (TODO locale)",
      data: {
        type: "likeReceived",
        conversationId: null,
        userData: user,
      },
    });
  }

  if (type === "superlike") {
    // TODO: Check user gold
    await Relation.updateOne(
      { _id: new mongoose.Types.ObjectId(itemId) },
      {
        $push: {
          swipes: { uid: new mongoose.Types.ObjectId(userId), type, createdAt: new Date() },
        },
      },
      { upsert: true }
    );

    const match = await saveMatch(userId, { itemId, isInstant: false });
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
    }
  );
  return relation?.swipes[0]?.type;
};

export const undoRelation = async (userId: string, itemId: string) => {
  const relation = await Relation.updateOne(
    { _id: new mongoose.Types.ObjectId(userId) },
    { $pull: { swipes: { uid: itemId } } }
  );

  await User.updateOne({ _id: userId }, { $push: { recommendations: itemId } });

  // Check match existance
  const match = await Match.findOne({ $all: [{ match: { $all: [userId, itemId] } }] });
  if (match) await onRemoveMatch(match._id);

  return relation;
};
