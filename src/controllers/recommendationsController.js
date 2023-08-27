import mongoose from 'mongoose';
import boom from 'boom';
import moment from 'moment';

import User from '../models/userModel.js';
import Relation from '../models/relationModel.js';

import { allowedDailySwipes } from './settingsController.js';
import { updateUserActivity } from './userController.js';

export const getRecommendations = async (req, reply) => {
  try {
    const user = req.body.userData;

    //TODO: implementar sortMode (affinity / distance)
    const sortMode = req.body.sortMode;

    const userId = mongoose.Types.ObjectId(user._id);
    updateUserActivity(userId);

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

    const pipeline = [
      user.location?.coordinates && {
        $geoNear: {
          near: user.location,
          distanceField: 'distance_in_meters',
          maxDistance: user.filter.distance * 1000,
          spherical: true,
        },
      },
      {
        $match: {
          _id: { $nin: swipes },
          'profile.images': { $exists: true, $type: 'array', $ne: [] },
          'preferences.invisibleMode': false,
          // 'profile.gender': { $in: [user.filter.showGender, 'any'] },
          'profile.birthday': {
            $gte: dateRange1,
            $lte: dateRange0,
          },
          ...(user.filter.showGender !== 'any' && {
            'profile.gender': user.filter.showGender,
          }),
          'filter.showGender': {
            $in: ['any', user.profile.gender],
          },
          'filter.smoking': {
            $in: [user.profile.smoke ? 'smoking' : 'not_smoking', 'any'],
          },
          'filter.children': {
            $in: [user.profile.children ? 'children' : 'no_children', 'any'],
          },
          ...(user.filter.relationship !== 'any' && {
            'filter.relationship': {
              $in: [user.filter.relationship, 'any'],
            },
          }),
        },
      },
      {
        $addFields: {
          affinity: {
            $add: [
              0.5,
              {
                $divide: [
                  {
                    $multiply: [
                      {
                        $size: {
                          $setIntersection: [
                            '$profile.interests',
                            user.profile.interests,
                          ],
                        },
                      },
                      0.5,
                    ],
                  },
                  user.profile.interests.length, // Avoid dividing by 0
                ],
              },
            ],
          },
        },
      },
      sortMode === 'affinity' && { $sample: { size: allowedDailySwipes } },
      sortMode === 'distance' && { $sort: { distance_in_meters: 1 } },
      {
        $limit: allowedDailySwipes,
      },
      {
        $project: {
          distance: { $divide: ['$distance_in_meters', 1000] },
          affinity: 1,
          'profile.images': 1,
        },
      },
    ].filter(stage => !!stage);

    // console.log('>>>>>>>>>>>> sortMode', sortMode);
    // console.log('pipeline');
    // console.dir(pipeline, { depth: null });

    // console.time('getCards');

    let recommendations = await User.aggregate(pipeline);

    // recommendations = recommendations.map(recUser => {
    //   let interestsScore = 0;
    //   user.profile.interests.forEach(interest => {
    //     if (recUser.profile.interests.includes(interest)) {
    //       // Normalize the interest score based on the total number of interests
    //       interestsScore += 0.5 / user.profile.interests.length;
    //     }
    //   });
    //   return { ...recUser, affinity: 0.5 + interestsScore };
    // });

    // console.log('>>>>>>>>>>>>> recommendations', recommendations);
    return recommendations || [];
  } catch (err) {
    throw boom.boomify(err);
  }
};
