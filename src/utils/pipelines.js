export const addPostUserInfo = [
  {
    $lookup: {
      from: 'users',
      localField: 'userId',
      foreignField: '_id',
      as: 'tempUserData',
    },
  },
  {
    $set: {
      tempUserData: {
        $first: '$tempUserData',
      },
    },
  },
  {
    $set: {
      userData: {
        name: '$tempUserData.profile.firstName',
        profileImage: { $first: '$tempUserData.profile.images' },
        plan: '$tempUserData.plan',
        goldUntil: '$tempUserData.goldUntil',
      },
    },
  },
  {
    $project: { tempUserData: 0 },
  },
];

export const addPostReactionsUserPicture = [
  {
    $unwind: { path: '$reactions', preserveNullAndEmptyArrays: true },
  },
  {
    $lookup: {
      from: 'users',
      localField: 'reactions.userId',
      foreignField: '_id',
      as: 'reactionUserProfile',
    },
  },
  {
    $project: {
      _id: 1,
      userId: 1,
      imageUrl: 1,
      caption: 1,
      category: 1,
      createdAt: 1,
      userData: 1,
      location: 1,
      reaction: {
        userId: '$reactions.userId',
        type: '$reactions.type',
        profileImage: {
          $first: { $first: '$reactionUserProfile.profile.images' },
        },
      },
    },
  },
  {
    $group: {
      _id: '$_id',
      userId: { $first: '$userId' },
      imageUrl: { $first: '$imageUrl' },
      caption: { $first: '$caption' },
      category: { $first: '$category' },
      createdAt: { $first: '$createdAt' },
      userData: { $first: '$userData' },
      location: { $first: '$location' },
      reactions: { $push: '$reaction' },
    },
  },
  {
    $addFields: {
      reactions: {
        $filter: {
          input: '$reactions',
          as: 'item',
          cond: {
            $gt: [{ $ifNull: ['$$item.type', 0] }, 0],
          },
        },
      },
    },
  },
];
