import mongoose from "mongoose";
import Match from "./model";
import User from "../user/model";
import { energyActions } from "../../src/utils/energyActions";
import { checkAndRewardAffiliate } from "../../src/controllers/rewardController";
import { SaveMatchInput } from "@bless/types/match/schema";

export const saveMatch = async (userId: string, { itemId, isInstant }: SaveMatchInput) => {
  const match = await Match.create({
    match: [new mongoose.Types.ObjectId(userId), new mongoose.Types.ObjectId(itemId)],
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

  return match;
};
