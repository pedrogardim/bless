db.getCollection('users').updateMany({}, [
  {
    $set: {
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
