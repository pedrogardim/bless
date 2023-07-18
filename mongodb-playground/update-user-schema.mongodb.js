/* global use, db */
// MongoDB Playground
// To disable this template go to Settings | MongoDB | Use Default Template For Playground.
// Make sure you are connected to enable completions and to be able to run a playground.
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.
// The result of the last command run in a playground is shown on the results panel.
// By default the first 20 documents will be returned with a cursor.
// Use 'console.log()' to print to the debug output.
// For more documentation on playgrounds please refer to
// https://www.mongodb.com/docs/mongodb-vscode/playgrounds/

// Select the database to use.
use('agape');

db.getCollection('users').updateMany({}, [
  {
    $set: {
      'profile.firstName': '$name',
      'profile.lastName': '$lastname',
      'profile.bio': '$profile.bio',
      'profile.images': '$profile.images',
      'profile.gender': '$profile.gender',
      'profile.birthday': '$profile.birthday',
      'profile.smoke': {
        $cond: {
          if: { $gte: [{ $rand: {} }, 0.5] },
          then: true,
          else: false,
        },
      },
      'profile.children': {
        $cond: {
          if: { $gte: [{ $rand: {} }, 0.5] },
          then: true,
          else: false,
        },
      },
      'preferences.invisibleMode': false,
      'preferences.blockSuggestion': false,
      'preferences.blockInstant': false,
      'preferences.pushOnMessage': false,
      'preferences.pushOnLike': false,
      'preferences.pushOnConnect': false,
      'filter.showMen': '$preferences.showMen',
      'filter.showMe': '$preferences.showMe',
      'filter.showWomen': '$preferences.showWomen',
      'filter.distance': '$preferences.distance',
      'filter.ageRange': '$preferences.ageRange',
      'filter.relationship': '$preferences.relationship',
    },
  },
  {
    $unset: [
      'name',
      'lastname',
      'profile.faithDescription',
      'profile.place',
      'profile.job',
      'profile.moreAboutMe',
      'preferences.showMen',
      'preferences.showMe',
      'preferences.showWomen',
    ],
  },
]);

db.getCollection('users').updateMany({}, [
  {
    $set: {
      'profile.smoke': {
        $cond: {
          if: { $gte: [{ $rand: {} }, 0.5] },
          then: true,
          else: false,
        },
      },
      'profile.children': {
        $cond: {
          if: { $gte: [{ $rand: {} }, 0.5] },
          then: true,
          else: false,
        },
      },
    },
  },
]);
