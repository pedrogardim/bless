import mongoose from 'mongoose';
import boom from 'boom';
import moment from 'moment';

import User from '../models/userModel.js';
import Relation from '../models/relationModel.js';

import { getFreeUserSwipesLeft } from './relationController.js';
import { allowedDailySwipes, swipesBetweenAds } from './settingsController.js';
import { updateUserActivity, checkUserPlan } from './userController.js';
import { insertAdCards } from './adController.js';

export const getCards = async (req, reply) => {
  try {
    const user = req.body.userData;
    // console.log('>>>>>>>>>  ', user);

    //TODO: implementar sortMode (affinity / distance)
    const sortMode = req.body.sortMode;
    console.log('>>>>>>>>>  sortMode', sortMode);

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
    query2['$or'] = [
      { 'filter.showGender': 'both' },
      {
        'filter.showGender': user.profile.gender === 'male' ? 'men' : 'women',
      },
    ];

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
        likeBack: 1,
        distance_in_meters: 1,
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
    });

    // console.log('pipeline');
    // console.dir(pipeline, { depth: null });

    // console.time('getCards');

    let cards = await User.aggregate(pipeline).limit(allowedDailySwipes);

    //se já não há mais users que cumprem os requisitos, e distancia é ilimitada,
    //buscar os sem localização que cumprem o query2 (gênero)
    if (cards.length === 0 && user.location && user.filter.distance === 99999) {
      cards = await User.find({
        ...query2,
        location: { $exists: false },
      }).limit(allowedDailySwipes);

      if ((cards.length > swipesBetweenAds && plan === 'free') || !plan) {
        cards = await insertAdCards(cards);
      }

      // console.log('>>>>>>>>>>>>> cards1', cards);
      return { data: cards, swipesLeft };
    }

    // if ((cards.length > swipesBetweenAds && plan === 'free') || !plan) {
    //   cards = await insertAdCards(cards);
    // }

    // console.log('>>>>>>>>>>>>> cards2', cards);
    return { data: cards, swipesLeft };
  } catch (err) {
    throw boom.boomify(err);
  }
};
