import mongoose from "mongoose";
//@ts-ignore
// import branchio from "branchio-sdk";

import User from "../user/model";
import DeletedUser from "../../src/models/deletedUserModel";
import Relation from "../relation/model";
import Match from "../match/model";

import { onRemoveMatch } from "../../src/controllers/matchController";
import { calculateAffinity, calculateDistance } from "../../src/utils/affinityScore";

import type { User as UserType } from "@bless/types/user/type";

import {
  GetUserProfileInput,
  GetUserInput,
  UpdateEnergyInput,
  GetUserByInput,
  UpdateUserInput,
} from "./schema";
import { deleteFolder } from "../storage/service";

// const branchioClient = branchio({
//   key: process.env.BRANCHIO_KEY,
//   secret: process.env.BRANCHIO_SECRET,
// });

// Get all users
export const getUsers = async ({
  page = 0,
  limit = 15,
  search = "",
  sortField = "name",
  sortOrder = 1,
  filter,
}: GetUserInput) => {
  const valueIsId = /^[a-f\d]{24}$/i.test(search);

  let query: Record<string, any> = valueIsId
    ? {
        _id: new mongoose.Types.ObjectId(search),
      }
    : {
        $or: [
          { name: { $regex: new RegExp(search, "i") } },
          { email: { $regex: new RegExp(search, "i") } },
        ],
      };

  if (filter === "plan") {
    query = { $and: [query, { plan: "gold" }] };
  }

  const results = await User.find(query)
    .sort({ [sortField]: sortOrder })
    .skip(page * limit)
    .limit(limit);

  const total = await User.countDocuments(query);

  return { results, page, limit, count: results.length, total };
};

export const getUserById = (id: string) => User.findById(id);

export const getUserProfile = async ({ id, targetId }: GetUserProfileInput) => {
  const [user, targetUser] = await Promise.all([User.findById(id), User.findById(targetId)]);

  if (user && targetUser) {
    user.affinity = calculateAffinity(targetUser, user);
    if (user.location?.coordinates && targetUser.location?.coordinates) {
      user.distance = calculateDistance(user.location.coordinates, targetUser.location.coordinates);
    }

    user.matchesCount = await Match.count({ match: id });
  }

  return user;
};

export const addUser = async (userData: UserType) => {
  userData.createdAt = new Date();
  const user = await User.create(userData);
  return user;
};

export const getUserBy = ({ key, value }: GetUserByInput) => User.findOne({ [key]: value });

export const updateUser = async ({ id, data, upsert = false }: UpdateUserInput) => {
  data.lastActivityAt = new Date();
  return await User.updateOne({ _id: id.toString() }, { $set: data }, { upsert });
};

export const updateUserEnergy = ({ id, energy, upsert = false }: UpdateEnergyInput) =>
  User.updateOne(
    { _id: id.toString() },
    { $set: { energyLevel: energy, lastActivityAt: new Date() } },
    { upsert },
  );

export const deleteUser = async (id: string) => {
  const userId = new mongoose.Types.ObjectId(id);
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

  const matches = await Match.aggregate(pipeline);

  const removedMatches = await Promise.all(matches.map((m) => onRemoveMatch(m._id)));

  const removedRelation = await Relation.findOneAndDelete({ _id: userId });
  const removedUser = await User.findOneAndDelete({ _id: userId });
  const removedImages = await deleteFolder(`users/${userId}/`);

  await DeletedUser.create({
    _id: userId,
    user: removedUser,
    matches: removedMatches.map((match) => ({
      data: match.deletedMatch,
      messages: match.deletedMessages,
    })),
    relations: removedRelation?.swipes,
    deletedBy: "user",
    deletedAt: new Date(),
  });

  return {
    removedMatches,
    removedRelation,
    removedUser,
    removedImages,
  };
};

export const updateUserActivity = async (id: string) => {
  const result = await User.updateOne(
    { _id: new mongoose.Types.ObjectId(id) },
    { $set: { lastActivityAt: new Date() } },
  );
  return result;
};

export const checkUserPlan = async (id: string) => {
  return (await User.findOne({ _id: id }).select("plan"))?.plan;
};

export const getRefererLink = async (id: string) => {
  //   const { url } = await branchioClient.link({
  //     channel: "applink",
  //     feature: "refer a friend",
  //     campaign: id,
  //     custom: id,
  //     data: {
  //       $desktop_deepviewinfo_outline: "agape_deepview_g3td",
  //       $ios_deepview: "agape_deepview_g3td",
  //       $android_deepview: "agape_deepview_g3td",
  //       $deeplink_path: "/login",
  //     },
  //   });
  const url = `https://bless.direct/login?referral=${id}`;
  return url;
};

export const isUserGold = async (id: string) => {
  const user = await User.findById(id);
  if (!user) return false;
  const isPaidGold = user.plan === "gold";
  const isTempGold = !!user.goldUntil && +new Date(user.goldUntil) > +new Date();

  return isPaidGold || isTempGold;
};

export const getCurrentUser = async (token: string, jwtDecode: (token: string) => any) => {
  const decoded = jwtDecode(token);
  const user = await User.findById(decoded.userId);
  if (!user) return {};
  return user;
};
