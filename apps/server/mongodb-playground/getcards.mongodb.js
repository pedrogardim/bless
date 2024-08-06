use('agape');

db.getCollection('users').aggregate([
  {
    $geoNear: {
      near: { type: 'Point', coordinates: [-122.406417, 37.785834] },
      distanceField: 'distance_in_meters',
      maxDistance: 99999000,
      query: {
        'profile.images': { $exists: true, $type: 'array', $ne: [] },
        // 'profile.birthday': {
        //   $gt: '1963-07-19T07:40:20.798Z',
        //   $lte: '1990-07-19T07:40:20.798Z',
        // },
        'preferences.invisibleMode': false,
        'filter.showMen': true,
        'profile.gender': 'female',
      },
    },
  },
  {
    $project: {
      _id: 1,
      name: 1,
      likeBack: 1,
      distance_in_meters: 1,
      plan: 1,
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
]);
