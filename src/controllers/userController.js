import boom from 'boom';
import mongoose from 'mongoose';
import moment from 'moment';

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

export const loginSignup = async (req, reply) => {
  try {
    const { key, userData } = req.body;
    // console.log('loginSignup key, userData', key, userData);
    const user = await User.findOne({ [key]: userData[key] });
    if (user === null) {
      // console.log('>>> creating user...');
      userData.createdAt = new Date();
      userData.lastLoginAt = new Date();
      userData.lastActivityAt = new Date();
      const createdUser = await User.create(userData);
      return createdUser;
    } else {
      user.lastLoginAt = new Date();
      user.lastActivityAt = new Date();
      await User.updateOne({ _id: user._id }, { $set: user });
      return user;
    }
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const updateUser = async (req, reply) => {
  try {
    const _id = req.params._id;
    const userData = req.body.userData;
    userData.lastActivityAt = new Date();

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

export const getCards = async (req, reply) => {
  try {
    const user = req.body.userData;
    // console.log('>>>>>>>>> Getting cards for ', user);
    const userId = mongoose.Types.ObjectId(user._id);
    updateUserActivity(userId);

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

    [
      // busca na tabela de swipes por likes/superlikes
      // retirado swipes do filtro, mostrar todo tipo de relation

      // {
      //   $lookup: {
      //     from: 'relations', // other table name
      //     let: { uid: '$_id' },
      //     pipeline: [
      //       { $unwind: '$swipes' },
      //       {
      //         $match: {
      //           $expr: {
      //             $and: [
      //               { $eq: ['$_id', '$$uid'] },
      //               {
      //                 $eq: [userId, '$swipes.uid'],
      //               },
      //             ],
      //           },
      //         },
      //       },
      //     ],
      //     as: 'likes', // alias
      //   },
      // },

      // // poe likes como campo do objeto
      // {
      //   $addFields: { likeBack: { $arrayElemAt: ['$likes.swipes.type', 0] } },
      // },

      // // exclui dislikes back
      // {
      //   $match: { likeBack: { $ne: 'dislike' } },
      // },

      // define que campos devolver
      {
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
      },
    ].map(pipe => pipeline.push(pipe));

    // console.log('pipeline');
    // console.dir(pipeline, { depth: null });

    // console.time('getCards');

    const cards = await User.aggregate(pipeline).limit(25);
    // console.log(cards.length);
    // console.timeEnd('getCards');
    return { data: cards, count: cards.length };
  } catch (err) {
    throw boom.boomify(err);
  }
};
