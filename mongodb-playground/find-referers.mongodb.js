/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use('agape');

db.getCollection('users').aggregate([
  {
    $match: {
      referrerId: ObjectId('65525df64b39fac31e7a3f83'),
    },
  },
  {
    $project: {
      '1day': {
        $ifNull: ['$rewards.firstLikeReceived', ''],
      },
      '7day': {
        $ifNull: ['$rewards.firstConnection', ''],
      },
      name: '$profile.firstName',
      profilePic: { $first: '$profile.images' },
      createdAt: 1,
    },
  },
]);
