import boom from 'boom';
import mongoose from 'mongoose';

import User from '../models/userModel.js';
import Relation from '../models/relationModel.js';
import Match from '../models/matchModel.js';

import { onRemoveMatch } from './matchController.js';
import { removeFolder } from './storageController.js';

// Get all users
export const getUsers = async (req, reply) => {
  try {
    const users = await User.find().limit(5);
    return users;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const getUserById = async (req, reply) => {
  try {
    const user = await User.findById(req.params._id);
    // console.log('user', user);
    return user;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const addUser = async (req, reply) => {
  try {
    const { userData } = req.body;
    console.log('Received:', userData);
    userData.createdAt = new Date();
    const user = await User.create(userData);
    console.log('user', user);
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
    const user = await User.updateOne(
      { _id: _id.toString() },
      { $set: userData },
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

    console.log(userId);
    const pipeline = [
      { $match: { match: userId } },
      { $unwind: '$match' },
      { $match: { match: { $ne: userId } } },
      {
        $project: {
          _id: 1,
        },
      },
    ];

    const matches = await Match.aggregate(pipeline);

    const removedMatches = await Promise.all(
      matches.map(m => onRemoveMatch(m._id)),
    );

    const removedRelation = await Relation.deleteOne({ _id: userId });
    const removedUser = await User.deleteOne({ _id: userId });
    const removedImages = await removeFolder(`users/${userId}/`);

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

export const updateUserActivity = async _id => {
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

export const checkUserPlan = async userId => {
  try {
    const result = await User.findOne({ _id: userId }).select('plan');
    return result.plan;
  } catch (err) {
    throw boom.boomify(err);
  }
};
