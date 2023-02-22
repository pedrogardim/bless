import boom from 'boom';
import mongoose from 'mongoose';
import moment from 'moment';

import User from '../models/userModel.js';
import Relation from '../models/relationModel.js';
import Match from '../models/matchModel.js';

import { onRemoveMatch } from './matchController.js';
import { removeFolder } from './storageController.js';
import { checkFreeUserCanSwipe } from './relationController.js';
import { getDailySwipesLimit } from './settingsController.js';

const dailySwipesLimit = getDailySwipesLimit();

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
    console.log('user', user);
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

export const getCards = async (req, reply) => {
  try {
    const user = req.body.userData;
    // console.log('>>>>>>>>>  ', user);
    const userId = mongoose.Types.ObjectId(user._id);
    updateUserActivity(userId);

    const plan = await checkUserPlan(userId);

    let limitCheck;

    if (plan === 'free' || !plan) {
      limitCheck = await checkFreeUserCanSwipe(userId);

      if (limitCheck.swipesLeft <= 0) {
        return { data: [], swipeStatus: limitCheck };
      }
    }
    // query 1 - swipes dados pelo user - para nao aparecer novamente
    const query1 = { _id: user._id };

    const relatedUsers = await Relation.findOne(query1);
    // console.log('found user likes', relatedUsers);

    let swipes = [];
    if (relatedUsers !== null) {
      const relatedUsers2 = relatedUsers.toObject();
      swipes = relatedUsers2.swipes.map(swipe => swipe.uid);
    }
    swipes = swipes.concat(userId);

    // / query2 - cards que correspondem aos filtros
    const ageRange0 = user.preferences.ageRange[0] || 18;
    const ageRange1 = user.preferences.ageRange[1] || 100;

    const dateRange0 = moment().subtract(ageRange0, 'years').toDate();
    const dateRange1 = moment().subtract(ageRange1, 'years').toDate();

    const query2 = {
      _id: { $nin: swipes },
    };

    if (user.profile.birthday) {
      query2['profile.birthday'] = {
        $gt: dateRange1,
        $lte: dateRange0,
      };
    }

    if (user.preferences.showMe) {
      query2['preferences.showMe'] = true;
    }

    if (user.profile.gender === 'male') {
      query2['preferences.showMen'] = true;
    }
    if (user.profile.gender === 'female') {
      query2['preferences.showWomen'] = true;
    }

    if (user.preferences.showMen && !user.preferences.showWomen) {
      query2['profile.gender'] = 'male';
    } else if (user.preferences.showWomen && !user.preferences.showMen) {
      query2['profile.gender'] = 'female';
    }

    // console.log('query2');
    // console.dir(query2, { depth: null });

    let pipeline = [];

    // inclui filtro geolocation se user tem location
    if (user.location && user.preferences.distance >= 0) {
      pipeline.push({
        $geoNear: {
          near: {
            type: 'Point',
            coordinates: [
              user.location.coordinates[0],
              user.location.coordinates[1],
            ],
          },
          distanceField: 'distance_in_meters',
          maxDistance: user.preferences.distance * 1000,
          query: query2,
        },
      });
    } else {
      pipeline.push({
        $match: query2,
      });
    }

    pipeline.push({
      $project: {
        _id: 1,
        name: 1,
        likeBack: 1,
        distance_in_meters: 1,
        'profile.birthday': 1,
        'profile.bio': 1,
        'profile.images': 1,
        'profile.gender': 1,
        'profile.place': 1,
        'profile.faithDescription': 1,
        'profile.moreAboutMe': 1,
        'profile.interests': 1,
      },
    });

    // console.log('pipeline');
    // console.dir(pipeline, { depth: null });

    // console.time('getCards');

    const cards = await User.aggregate(pipeline).limit(dailySwipesLimit);

    //se já não há mais users que cumprem os requisitos, e distancia é ilimitada,
    //buscar os sem localização que cumprem o query2 (gênero)
    if (
      cards.length === 0 &&
      user.location &&
      user.preferences.distance === 99999
    ) {
      const noLocationQuery = await User.find({
        ...query2,
        location: { $exists: false },
      }).limit(dailySwipesLimit);

      return { data: noLocationQuery, swipeStatus: limitCheck };
    }
    // console.log(cards.length);
    // console.timeEnd('getCards');
    return { data: cards, swipeStatus: limitCheck };
  } catch (err) {
    throw boom.boomify(err);
  }
};
