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
