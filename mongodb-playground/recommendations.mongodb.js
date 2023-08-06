db.getCollection('users').aggregate([
  {
    $geoNear: {
      near: { type: 'Point', coordinates: [-122.406417, 37.785834] },
      distanceField: 'distance',
      maxDistance: 99999000,
      spherical: true,
    },
  },
  {
    $match: {
      'profile.images': { $exists: true, $type: 'array', $ne: [] },
      // 'preferences.invisibleMode': false,
      // 'profile.gender': { $in: ['male', 'female'] },
      'profile.birthday': {
        $gte: '1947-08-03T22:57:41.487Z',
        $lte: '2005-08-03T21:57:41.487Z',
      },
      // 'filter.relationship': { $in: ['any', 'any'] },
      // 'filter.smoking': { $in: ['not_smoking', 'any'] },
      // 'filter.children': { $in: ['no_children', 'any'] },
    },
  },
  { $project: { distance: 1, profile: 1, filter: 1, location: 1 } },
]);
