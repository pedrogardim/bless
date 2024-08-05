db.getCollection('users').updateMany({}, [
  {
    $set: {
      'profile.images': {
        $cond: {
          if: { $eq: ['$profile.gender', 'female'] },
          then: [
            {
              $concat: [
                'https://source.unsplash.com/featured/?woman',
                '&',
                {
                  $toString: {
                    $rand: {},
                  },
                },
              ],
            },
          ],
          else: [
            {
              $concat: [
                'https://source.unsplash.com/featured/?man',
                '&',
                {
                  $toString: {
                    $rand: {},
                  },
                },
              ],
            },
          ],
        },
      },
    },
  },
]);
