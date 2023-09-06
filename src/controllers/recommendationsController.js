import mongoose from 'mongoose';
import boom from 'boom';
import moment from 'moment';

import User from '../models/userModel.js';
import Relation from '../models/relationModel.js';

import { allowedDailySwipes } from './settingsController.js';
import { updateUserActivity } from './userController.js';
import { calculateAffinity } from '../utils/affinityScore.js';

export const getRecommendations = async (req, reply) => {
  try {
    const user = req.body.userData;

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
          ...(user.filter.children !== 'any' && {
            'profile.children':
              user.filter.children === 'children' ? true : false,
          }),
          ...(user.filter.smoking !== 'any' && {
            'profile.smoke': user.filter.smoking === 'smoking' ? true : false,
          }),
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
                  user.profile.interests.length,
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

    let recommendations = await User.aggregate(pipeline);

    //TODO: Remove after QA
    // console.log(user.filter);
    // recommendations.forEach(async r => {
    //   const recUser = await User.findById(r._id);
    //   let calculatedAffinity = calculateAffinity(user, recUser) / 100;
    //   if (r.affinity.toFixed(4) !== calculatedAffinity.toFixed(4)) {
    //     console.log(
    //       '>>>>>DIFFERENT AFFINITY!!!',
    //       r.affinity,
    //       calculatedAffinity,
    //     );

    //     console.log('>>>>>INTERESTS');
    //     console.log('>USER:');
    //     console.log(user.profile.interests);
    //     console.log('>TARGET:');
    //     console.log(recUser.profile.interests);

    //     console.log('>>>>>SMOKE');
    //     console.log('>USER:');
    //     console.log(user.filter.smoking);
    //     console.log('>TARGET:');
    //     console.log(recUser.profile.smoke);

    //     console.log('>>>>>CHILDREN');
    //     console.log('>USER:');
    //     console.log(user.filter.children);
    //     console.log('>TARGET:');
    //     console.log(recUser.profile.children);

    //     console.log('>>>>>RELATION');
    //     console.log('>USER:');
    //     console.log(user.filter.relationship);
    //     console.log('>TARGET:');
    //     console.log(recUser.filter.relationship);
    //   }
    //   return {
    //     ...r,
    //     calculatedAffinity,
    //   };
    // });

    return recommendations || [];
  } catch (err) {
    throw boom.boomify(err);
  }
};
