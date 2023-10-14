import geolib from 'geolib';

export const calculateDistance = (coord1, coord2) => {
  const distance = geolib.getDistance(
    { latitude: coord1[1], longitude: coord1[0] },
    { latitude: coord2[1], longitude: coord2[0] },
  );
  //console.log('distance', distance / 1000);
  return distance / 1000;
};

export const calculateAffinity = (user, targetUser) => {
  let filterScore = 0;

  // 1.1 - Gender Matching
  if (
    user.filter.showGender === targetUser.profile.gender ||
    user.filter.showGender === 'any'
  ) {
    filterScore += scoreWeight.gender;
    //console.log('1.1 - Gender Matching');
  }

  // 1.2 - Age Matching
  const targetUserAge =
    new Date().getFullYear() -
    new Date(targetUser.profile.birthday).getFullYear();
  if (
    targetUserAge >= user.filter.ageRange[0] &&
    targetUserAge <= user.filter.ageRange[1]
  ) {
    filterScore += scoreWeight.age;
    //TODO: Remove after QA
    //console.log('targetUserAge', targetUserAge);
    //console.log('1.2 - Age Matching');
  }

  // 1.3 - Distance Matching
  const distance = calculateDistance(
    user.location.coordinates,
    targetUser.location.coordinates,
  );
  if (distance <= user.filter.distance) {
    filterScore += scoreWeight.distance;
    //console.log('1.3 - Distance Matching');
  }

  // 1.4 - Relationship Matching
  if (
    user.filter.relationship === targetUser.filter.relationship ||
    user.filter.relationship === 'any' ||
    targetUser.filter.relationship === 'any'
  ) {
    filterScore += scoreWeight.relationship;
    //console.log('1.4 - Relationship Matching');
  }

  // 1.5 - Smoking Matching
  if (
    (user.filter.smoking === 'smoking' && targetUser.profile.smoke) ||
    (user.filter.smoking === 'not_smoking' && !targetUser.profile.smoke) ||
    user.filter.smoking === 'any'
  ) {
    filterScore += scoreWeight.smoking;
    //console.log('1.5 - Smoking Matching');
  }

  // 1.6 - Children Matching
  if (
    (user.filter.children === 'children' && targetUser.profile.children) ||
    (user.filter.children === 'no_children' && !targetUser.profile.children) ||
    user.filter.children === 'any'
  ) {
    filterScore += scoreWeight.children;
    //console.log('1.6 - Children Matching');
  }

  // Calculate the maximum filter score based on the scoreWeight object
  const maxFilterScore =
    scoreWeight.relationship +
    scoreWeight.children +
    scoreWeight.smoking +
    scoreWeight.gender +
    scoreWeight.age +
    scoreWeight.distance;

  // ...

  // Interests Matching
  let interestsScore = 0;
  user.profile.interests.forEach(interest => {
    if (targetUser.profile.interests.includes(interest)) {
      // Normalize the interest score based on the total number of interests
      interestsScore += scoreWeight.interests / user.profile.interests.length;
    }
  });
  //console.log('Interests', interestsScore);

  // Final Scoring
  // Normalize the filter score by dividing by maxFilterScore and multiplying by 100 minus the weight of interests
  // Normalize the interests score by multiplying by the weight of interests
  const finalScore =
    (filterScore / maxFilterScore) * (100 - scoreWeight.interests) +
    interestsScore;

  return finalScore;
};

const scoreWeight = {
  relationship: 10,
  children: 5,
  smoking: 5,
  interests: 50,
  gender: 10,
  age: 10,
  distance: 10,
};

// const user = {
//   profile: {
//     images: ['https://source.unsplash.com/featured/?woman&0.152204'],
//     interests: ['photography', 'yoga', 'yoga', 'english', 'cooking'],
//     birthday: '1998-09-20T17:42:37.000Z', //
//     gender: 'female',
//     firstName: 'Anne santthus',
//     smoke: true,
//     children: false,
//   },
//   preferences: {
//     distance: 99999,
//     ageRange: [19, 30],
//     invisibleMode: false,
//     blockSuggestion: false,
//     blockInstant: false,
//     pushOnMessage: false,
//     pushOnLike: false,
//     pushOnConnect: false,
//   },
//   filter: {
//     distance: 170,
//     ageRange: [19, 30],
//     showGender: 'any',
//     smoking: 'any',
//     children: 'any',
//     relationship: 'wedding',
//   },
//   affiliates: [],
//   _id: '6453ebadba8eabbf03ac54e4',
//   email: 'santthusanne@gmail.com',
//   expoPushTokens: [],
//   platform: 'android',
//   __v: 0,
//   plan: 'free',
//   location: { type: 'Point', coordinates: [-46.633308, -23.55052] },
// };

// const targetUser = {
//   profile: {
//     images: [
//       'https://storage.googleapis.com/agape-app-storage/users/64a1a9235a5ec7440f1cf5a8/88D873E4-4015-4309-9F89-E4BF61699420_C022B455-5AC8-4245-B61A-C0A787168C43_1688706669.jpg',
//       'https://storage.googleapis.com/agape-app-storage/users/64a1a9235a5ec7440f1cf5a8/88D873E4-4015-4309-9F89-E4BF61699420_0760E088-2BFB-4F36-8C58-F0B3104C6067_1688423152.jpg',
//       'https://storage.googleapis.com/agape-app-storage/users/64a1a9235a5ec7440f1cf5a8/88D873E4-4015-4309-9F89-E4BF61699420_717D842C-39D6-4739-8F9D-58392FFA2F7C_1688448779.jpg',
//     ],
//     interests: [
//       'photography',
//       'cycling',
//       'english',
//       'spanish',
//       'portuguese',
//       'rock',
//       'cooking',
//     ],
//     birthday: '1967-01-10T23:25:31.000Z',
//     gender: 'male',
//     firstName: 'Anderson',
//     lastName: 'Miranda',
//   },
//   preferences: {
//     invisibleMode: false,
//     blockSuggestion: false,
//     blockInstant: false,
//     pushOnMessage: false,
//     pushOnLike: true,
//     pushOnConnect: false,
//   },
//   filter: {
//     showGender: 'female',
//     distance: 100,
//     ageRange: [18, 37],
//     relationship: 'wedding',
//     smoking: 'any',
//     children: 'any',
//   },
//   _id: '64a1a9235a5ec7440f1cf5a8',
//   email: 'me@andersonmiranda.com',
//   expoPushTokens: [],
//   platform: 'ios',
//   plan: 'free',
//   location: { type: 'Point', coordinates: [-48.063242, -22.909883] },
//   energyLevel: -250,
//   affiliates: [],
// };

// Example usage
// const affinityScore = calculateAffinity(user, targetUser);
// //console.log(`Affinity Score: ${affinityScore}`);
