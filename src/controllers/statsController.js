import boom from 'boom';
import User from '../models/userModel.js';

export const getStats = async (req, reply) => {
  try {
    const totalUserCount = await User.countDocuments({});

    const activeUsersCount = {};

    activeUsersCount.lastWeek = await User.countDocuments({
      lastActivityAt: { $gte: new Date().setDate(new Date().getDate() - 7) },
    });
    activeUsersCount.lastMonth = await User.countDocuments({
      lastActivityAt: { $gte: new Date().setDate(new Date().getDate() - 30) },
    });

    const goldUserCount = await User.countDocuments({
      plan: 'gold',
    });

    const platformUserCount = (
      await User.aggregate([
        {
          $group: {
            _id: '$platform',
            count: { $sum: 1 },
          },
        },
      ])
    ).reduce((obj, item) => Object.assign(obj, { [item._id]: item.count }), {});

    const dailyUserReport = await User.aggregate([
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    return {
      totalUserCount,
      activeUsersCount,
      goldUserCount,
      platformUserCount,
      dailyUserReport,
    };
  } catch (err) {
    throw boom.boomify(err);
  }
};
