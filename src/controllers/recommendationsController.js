import mongoose from 'mongoose';
import boom from 'boom';
import moment from 'moment';

import User from '../models/userModel.js';
import Relation from '../models/relationModel.js';

import { getFreeUserSwipesLeft } from './relationController.js';
import { allowedDailySwipes, swipesBetweenAds } from './settingsController.js';
import { updateUserActivity, checkUserPlan } from './userController.js';
import { insertAdCards } from './adController.js';

export const getRecommendations = async (req, reply) => {
  try {
    const user = req.body.userData;

    //TODO: implementar sortMode (affinity / distance)
    const sortMode = req.body.sortMode;

    const userId = mongoose.Types.ObjectId(user._id);
    updateUserActivity(userId);

    const plan = user.plan;

    let swipesLeft = 'unlimited';

    if (plan === 'free' || !plan) {
      swipesLeft = await getFreeUserSwipesLeft(userId);

      if (swipesLeft <= 0) {
        return { data: [], swipesLeft };
      }
    }

    // swipes dados pelo user - para nao aparecer novamente
    const relatedUsers = await Relation.findOne({ _id: user._id });

    let swipes = [];
    if (relatedUsers !== null) {
      const relatedUsers2 = relatedUsers.toObject();
      swipes = relatedUsers2.swipes.map(swipe => swipe.uid);
    }
    swipes = swipes.concat(userId);

    // / query2 - cards que correspondem aos filtros
    const ageRange0 = user.filter.ageRange[0] || 18;
    const ageRange1 = user.filter.ageRange[1] || 100;

    const dateRange0 = moment().subtract(ageRange0, 'years').toDate();
    const dateRange1 = moment().subtract(ageRange1, 'years').toDate();

    const query2 = {
      _id: { $nin: swipes },
      'profile.images': { $exists: true, $type: 'array', $ne: [] }, //descarta usuarios sem fotos
    };

    if (user.profile.birthday) {
      query2['profile.birthday'] = {
        $gt: dateRange1,
        $lte: dateRange0,
      };
    }

    query2['preferences.invisibleMode'] = false;

    //check my filter, to get recommended users
    if (user.filter.showGender === 'men') {
      query2['profile.gender'] = 'male';
    } else if (user.filter.showGender === 'women') {
      query2['profile.gender'] = 'female';
    }

    //check recommended users filter, to match me
    query2['filter.showGender'] = {
      $in: ['both', user.profile.gender === 'male' ? 'men' : 'women'],
    };

    // console.log('query2');
    // console.dir(query2, { depth: null });

    let pipeline = [];

    // inclui filtro geolocation se user tem location
    if (user.location && user.filter.distance >= 0) {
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
          maxDistance: user.filter.distance * 1000,
          // query: query2,
        },
      });
    } else {
      pipeline.push({
        $match: query2,
      });
    }

    const queryProject = {
      $project: {
        _id: 1,
        likeBack: 1,
        distance: { $divide: ['$distance_in_meters', 1000] },
        plan: 1,
        //TODO: calcular o valor da afinidade
        affinity: { $rand: {} },
        'profile.firstName': 1,
        'profile.lastName': 1,
        'profile.birthday': 1,
        'profile.bio': 1,
        'profile.images': 1,
        'profile.gender': 1,
        'profile.place': 1,
        'profile.faithDescription': 1,
        'profile.moreAboutMe': 1,
        'profile.interests': 1,
      },
    };

    pipeline.push(queryProject);

    // const userLocation = user.location.coordinates;

    // const pipeline = [
    //   {
    //     $geoNear: {
    //       near: { type: 'Point', coordinates: userLocation },
    //       distanceField: 'distance',
    //       maxDistance: user.filter.distance * 1000,
    //       spherical: true,
    //     },
    //   },
    //   {
    //     $match: {
    //       _id: { $nin: swipes },
    //       'profile.images': { $exists: true, $type: 'array', $ne: [] },
    //       'preferences.invisibleMode': false,
    //       'profile.gender': { $in: [user.filter.showGender, 'both'] },
    //       'profile.birthday': {
    //         $gte: new Date(
    //           new Date().setFullYear(
    //             new Date().getFullYear() - user.filter.ageRange[1],
    //           ),
    //         ),
    //         $lte: new Date(
    //           new Date().setFullYear(
    //             new Date().getFullYear() - user.filter.ageRange[0],
    //           ),
    //         ),
    //       },
    //       'filter.relationship': {
    //         $in: [user.filter.relationship, 'any'],
    //       },
    //       'filter.smoking': {
    //         $in: [user.profile.smoke ? 'smoking' : 'not_smoking', 'any'],
    //       },
    //       'filter.children': {
    //         $in: [user.profile.children ? 'children' : 'no_children', 'any'],
    //       },
    //     },
    //   },
    //   {
    //     $project: {
    //       distance: 1,
    //       profile: 1,
    //       filter: 1,
    //       location: 1,
    //     },
    //   },
    // ];

    // console.log('pipeline');
    // console.dir(pipeline, { depth: null });

    // console.time('getCards');

    let recommendations = await User.aggregate(pipeline).limit(
      allowedDailySwipes,
    );

    //se já não há mais users que cumprem os requisitos, e distancia é ilimitada,
    //buscar os sem localização que cumprem o query2 (gênero)
    if (
      recommendations.length === 0 &&
      user.location &&
      user.filter.distance === 99999
    ) {
      recommendations = await User.aggregate([
        {
          $match: {
            ...query2,
            location: { $exists: false },
          },
        },
        queryProject,
      ]).limit(allowedDailySwipes);
      return recommendations || [];
    }

    // console.log('>>>>>>>>>>>>> recommendations', recommendations);
    return recommendations || [];
  } catch (err) {
    throw boom.boomify(err);
  }
};
