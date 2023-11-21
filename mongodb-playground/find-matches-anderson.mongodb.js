/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use('agape');

const userId = ObjectId('64fd9d38fc9399a51566313f');
const pipeline = [
  { $match: { match: userId } },
  { $unwind: '$match' },
  { $match: { match: { $ne: userId } } },

  //procura dados do usuário
  {
    $lookup: {
      from: 'users',
      localField: 'match',
      foreignField: '_id',
      as: 'userDetails',
    },
  },

  // poe likes como campo do objeto
  {
    $addFields: { userData: { $arrayElemAt: ['$userDetails', 0] } },
  },

  // define que campos devolver
  {
    $project: {
      lastMessage: 1,
      'userData._id': 1,
      'userData.name': '$userData.profile.firstName',
      'userData.email': '$userData.email',
      'userData.profileImage': { $first: '$userData.profile.images' },
    },
  },
  { $sort: { 'lastMessage.createdAt': -1 } },
];

db.getCollection('matches').aggregate(pipeline);
