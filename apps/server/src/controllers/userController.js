import boom from "boom";
import util from "util";
import mongoose from "mongoose";
import * as dotenv from "dotenv";
dotenv.config();

import User from "../../modules/user/model";
import DeletedUser from "../models/deletedUserModel.js";
import Relation from "../../modules/relation/model";
import Match from "../../modules/match/model";
import Post from "../models/postsModel.js";

import { onRemoveMatch } from "./matchController.js";
import { calculateAffinity, calculateDistance } from "../utils/affinityScore.js";

// import branchio from "branchio-sdk";
import { deleteFolder } from "../../modules/storage/service";

// const client = branchio({
//   key: process.env.BRANCHIO_KEY,
//   secret: process.env.BRANCHIO_SECRET,
// });

// Get all users
export const getUsers = async (req, reply) => {
  try {
    let {
      page = 0,
      limit = 15,
      value = "",
      sortField = "name",
      sortOrder = 1,
      filter = "",
    } = req.query;

    page = parseInt(page);
    limit = parseInt(limit);
    sortOrder = parseInt(sortOrder);

    const valueIsId = /^[a-f\d]{24}$/i.test(value);

    let query = valueIsId
      ? {
          _id: mongoose.Types.ObjectId(value),
        }
      : {
          $or: [
            { name: { $regex: new RegExp(value, "i") } },
            { email: { $regex: new RegExp(value, "i") } },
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
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const getUserById = async (req, reply) => {
  try {
    const user = await User.findById(req.params._id);
    return user;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const getUserProfile = async (req, reply) => {
  try {
    const user = await User.findById(req.params._id);
    const targetUser = await User.findById(req.params.targetId);
    user.affinity = calculateAffinity(targetUser, user);
    if (user.location?.coordinates && targetUser.location?.coordinates) {
      user.distance = calculateDistance(user.location.coordinates, targetUser.location.coordinates);
    }

    user.postsCount = await Post.count({ userId: req.params._id });
    user.matchesCount = await Match.count({ match: req.params._id });

    return user;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const addUser = async (req, reply) => {
  try {
    const { userData } = req.body;
    console.log("Received:", userData);
    userData.createdAt = new Date();
    const user = await User.create(userData);
    console.log("user", user);
    return user;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const getUserBy = async (req, reply) => {
  try {
    const { key, value } = req.params;
    // console.log({ [key]: value });
    const user = await User.findOne({ [key]: value });
    return user;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const updateUser = async (req, reply) => {
  try {
    const _id = req.params._id;
    const userData = req.body.userData;
    userData.lastActivityAt = new Date();
    // console.log('>>>>>>> updateUser', _id, userData);
    const upsert = req.body.upsert || false;

    // console.log(_id, userData, upsert);
    const user = await User.updateOne({ _id: _id.toString() }, { $set: userData }, { upsert });
    return user;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const updateUserEnergy = async (req, reply) => {
  try {
    const _id = req.params._id;
    const energyLevel = req.body.energyLevel;
    const lastActivityAt = new Date();
    const upsert = req.body.upsert || false;
    const user = await User.updateOne(
      { _id: _id.toString() },
      { $set: { energyLevel, lastActivityAt } },
      { upsert },
    );
    return user;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const deleteUser = async (req, reply) => {
  try {
    const userId = mongoose.Types.ObjectId(req.params._id);

    let isDashboard = req.body?.isDashboard;

    console.log(">>>deleting", userId);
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
      deletedBy: isDashboard ? "admin" : "user",
      deletedAt: new Date(),
    });

    return {
      removedMatches,
      removedRelation,
      removedUser,
      removedImages,
    };
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const updateUserActivity = async (_id) => {
  try {
    const result = await User.updateOne(
      { _id: mongoose.Types.ObjectId(_id) },
      { $set: { lastActivityAt: new Date() } },
    );
    return result;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const checkUserPlan = async (userId) => {
  try {
    const result = await User.findOne({ _id: userId }).select("plan");
    return result.plan;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const getRefererLink = async (req, reply) => {
  try {
    const _id = req.params._id;

    // const { url } = await client.link({
    //   channel: 'applink',
    //   feature: 'refer a friend',
    //   campaign: _id,
    //   custom: _id,
    //   data: {
    //     $desktop_deepviewinfo_outline: 'agape_deepview_g3td',
    //     $ios_deepview: 'agape_deepview_g3td',
    //     $android_deepview: 'agape_deepview_g3td',
    //     $deeplink_path: '/login',
    //   },
    // });
    const url = `https://bless.direct/login?referral=${_id}`;
    return url;
  } catch (err) {
    throw boom.boomify(err);
  }
};
