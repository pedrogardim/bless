import boom from 'boom';
import moment from 'moment';

import User from './userModel.js';
// import Relation from '../relation/relationModel';

// Get all users
export const getUsers = async (req, reply) => {
  try {
    const users = await User.find().limit(5);
    return users;
  } catch (err) {
    throw boom.boomify(err);
  }
};

// // Handle index actions
// exports.index = function (req, res) {
//   User.find()
//     .limit(2)
//     .then(users => {
//       res.json(users); // eslint-disable-line no-param-reassign
//     })
//     .catch(e => res.json(e));
// };

// exports.new = function (req, res) {
//   console.log('Received:', req.body.userData);
//   User.create({ ...req.body.userData })
//     // .then((res) => res.json({ status: "ok" }))
//     .then(result => {
//       console.log(result);
//       res.json(result);
//     })
//     .catch(err => res.json({ status: 'error', message: err }));
// };

// exports.view = function (req, res) {
//   User.findById(req.params._id)
//     .then(result => {
//       res.json(result);
//     })
//     .catch(err => res.json({ status: 'error', message: err }));
// };

// exports.getUserBy = function (req, res) {
//   const { key, value } = req.body;
//   console.log({ [key]: value });
//   User.findOne({ [key]: value })
//     .then(result => {
//       res.json(result);
//     })
//     .catch(err => res.json({ status: 'error', message: err }));
// };

// exports.loginSignup = function (req, res) {
//   const { key, userData } = req.body;
//   console.log('loginSignup key, userData', key, userData);
//   User.findOne({ [key]: userData[key] })
//     .then(result => {
//       if (result === null) {
//         userData.createdAt = new Date();
//         User.create(userData)
//           .then(result2 => {
//             res.json(result2);
//           })
//           .catch(err => res.json({ status: 'error', message: err }));
//       } else {
//         res.json(result);
//       }
//     })
//     .catch(err => res.json({ status: 'error', message: err }));
// };

// exports.update = function (req, res) {
//   const _id = req.params._id;
//   const userData = req.body.userData;
//   const upsert = req.body.upsert || false;

//   console.log(_id, userData, upsert);

//   // mongoose.connection.db.collection("relations"). acessa o comando nativo do MOngoDB
//   User.updateOne({ _id: _id.toString() }, { $set: userData }, { upsert })
//     .then(result => res.json({ status: 'ok' }))
//     .catch(err => res.json({ status: 'error', message: err }));
// };

// exports.getCards = function (req, res) {
//   const user = req.body.user;

//   // console.log("Getting cards for ", user);

//   const userId = mongoose.Types.ObjectId(user._id);

//   // / query 1 - swipes dados pelo user - para nao aparecer novamente
//   const query1 = { _id: user._id };

//   Relation.findOne(query1)
//     .then(results => {
//       // console.log("found user likes", results);

//       let swipes = [];
//       if (results !== null) {
//         results = results.toObject();
//         swipes = results.swipes.map(swipe => swipe.uid);
//       }
//       swipes = swipes.concat(userId);

//       // / query2 - cards que correspondem aos filtros
//       const ageRange0 = user.preferences.ageRange[0] || 18;
//       const ageRange1 = user.preferences.ageRange[1] || 100;

//       const dateRange0 = moment().subtract(ageRange0, 'years').toDate();
//       const dateRange1 = moment().subtract(ageRange1, 'years').toDate();

//       const query2 = {
//         _id: { $nin: swipes },
//       };

//       if (user.profile.birthday) {
//         query2['profile.birthday'] = {
//           $gt: dateRange1,
//           $lte: dateRange0,
//         };
//       }

//       if (user.preferences.showMe) {
//         query2['preferences.showMe'] = true;
//       }

//       if (user.profile.gender === 'Male') {
//         query2['preferences.showMen'] = true;
//       }
//       if (user.profile.gender === 'Female') {
//         query2['preferences.showWomen'] = true;
//       }

//       if (user.preferences.showMen && !user.preferences.showWomen) {
//         query2['profile.gender'] = 'Male';
//       } else if (user.preferences.showWomen && !user.preferences.showMen) {
//         query2['profile.gender'] = 'Female';
//       }

//       // console.log("query2");
//       // console.dir(query2, { depth: null });

//       let pipeline = [];

//       // inclui filtro geolocation se user tem location
//       if (user.location) {
//         pipeline.push({
//           $geoNear: {
//             near: {
//               type: 'Point',
//               coordinates: [
//                 user.location.coordinates[0],
//                 user.location.coordinates[1],
//               ],
//             },
//             distanceField: 'distance_in_meters',
//             maxDistance: user.preferences.distance * 1000,
//             query: query2,
//           },
//         });
//       }

//       [
//         // busca na tabela de swipes por likes/superlikes
//         {
//           $lookup: {
//             from: 'relations', // other table name
//             let: { uid: '$_id' },
//             pipeline: [
//               { $unwind: '$swipes' },
//               {
//                 $match: {
//                   $expr: {
//                     $and: [
//                       { $eq: ['$_id', '$$uid'] },
//                       {
//                         $eq: [userId, '$swipes.uid'],
//                       },
//                     ],
//                   },
//                 },
//               },
//             ],
//             as: 'likes', // alias
//           },
//         },

//         // poe likes como campo do objeto
//         {
//           $addFields: { likeBack: { $arrayElemAt: ['$likes.swipes.type', 0] } },
//         },

//         // exclui dislikes back
//         {
//           $match: { likeBack: { $ne: 'dislike' } },
//         },

//         // define que campos devolver
//         {
//           $project: {
//             _id: 1,
//             name: 1,
//             likeBack: 1,
//             distance_in_meters: 1,
//             'profile.birthday': 1,
//             'profile.bio': 1,
//             'profile.images': 1,
//             'profile.gender': 1,
//             'profile.place': 1,
//             'profile.faithDescription': 1,
//           },
//         },
//       ].map(pipe => pipeline.push(pipe));

//       // console.log("pipeline");
//       // console.dir(pipeline, { depth: null });

//       // console.time("getCards");
//       return User.aggregate(pipeline)
//         .limit(10)
//         .then(results2 => {
//           console.log(results2.length);
//           // console.timeEnd("getCards");
//           res.json({
//             status: 'success',
//             data: results2,
//             count: results2.length,
//           });
//         })
//         .catch(e => {
//           console.log(e);
//           res.json(e);
//         });
//     })
//     .catch(e => {
//       console.log(e);
//       res.json(e);
//     });
// };
