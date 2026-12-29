import geolib from "geolib";

export const calculateDistance = (coord1, coord2) => {
  const distance = geolib.getDistance(
    { latitude: coord1[1], longitude: coord1[0] },
    { latitude: coord2[1], longitude: coord2[0] }
  );
  //console.log('distance', distance / 1000);
  return distance / 1000;
};

export const calculateAffinity = (user, targetUser) => {
  let filterScore = 0;

  // 1.1 - Gender Matching
  if (user.filter.showGender === targetUser.profile.gender || user.filter.showGender === "any") {
    filterScore += scoreWeight.gender;
    //console.log('1.1 - Gender Matching');
  }

  // 1.2 - Age Matching
  const targetUserAge =
    new Date().getFullYear() - new Date(targetUser.profile.birthday).getFullYear();
  if (targetUserAge >= user.filter.ageRange[0] && targetUserAge <= user.filter.ageRange[1]) {
    filterScore += scoreWeight.age;
    //TODO: Remove after QA
    //console.log('targetUserAge', targetUserAge);
    //console.log('1.2 - Age Matching');
  }

  // 1.3 - Distance Matching
  const distance = calculateDistance(user.location.coordinates, targetUser.location.coordinates);
  if (distance <= user.filter.distance) {
    filterScore += scoreWeight.distance;
    //console.log('1.3 - Distance Matching');
  }

  // 1.4 - Relationship Matching
  if (
    user.filter.relationship === targetUser.filter.relationship ||
    user.filter.relationship === "any" ||
    targetUser.filter.relationship === "any"
  ) {
    filterScore += scoreWeight.relationship;
    //console.log('1.4 - Relationship Matching');
  }

  // 1.5 - Children Matching
  if (
    (user.filter.children === "children" && targetUser.profile.children) ||
    (user.filter.children === "no_children" && !targetUser.profile.children) ||
    user.filter.children === "any"
  ) {
    filterScore += scoreWeight.children;
    //console.log('1.6 - Children Matching');
  }

  // Calculate the maximum filter score based on the scoreWeight object
  // const maxFilterScore =
  //   scoreWeight.relationship +
  //   scoreWeight.children +
  //   scoreWeight.gender +
  //   scoreWeight.age +
  //   scoreWeight.distance;

  // ...

  // Church Matching
  let churchScore = 0;
  if (targetUser.profile.church === user.profile.church) {
    churchScore = scoreWeight.church;
  }

  // Interests Matching
  let interestsScore = 0;
  user.profile.interests.forEach((interest) => {
    if (targetUser.profile.interests.includes(interest)) {
      // Normalize the interest score based on the total number of interests
      // interestsScore += scoreWeight.interests / user.profile.interests.length;
      interestsScore += scoreWeight.interests;
    }
  });
  //console.log('Interests', interestsScore);

  // Final Scoring
  // Normalize the filter score by dividing by maxFilterScore and multiplying by 100 minus the weight of interests
  // Normalize the interests score by multiplying by the weight of interests
  //
  // TODO: Review if previous logic is necesary
  //
  // const finalScore =
  //   (filterScore / maxFilterScore) * (100 - scoreWeight.interests) +
  //   interestsScore;

  const finalScore = filterScore + churchScore + interestsScore;

  return finalScore > 100 ? 100 : finalScore;
};

const scoreWeight = {
  relationship: 10,
  children: 10,
  interests: 10,
  church: 10,
  gender: 10,
  age: 10,
  distance: 10,
};
