import boom from 'boom';
import Settings from '../models/settingsModel.js';

export let allowedDailySwipes;
export let swipesBetweenAds;

export const getSettings = async (req, res) => {
  try {
    const settings = await Settings.findOne();
    allowedDailySwipes = settings.plans.free.allowedDailySwipes || 15;
    swipesBetweenAds = settings.plans.free.swipesBetweenAds;
    return settings;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const updateSettings = async (req, res) => {
  try {
    const newSettings = req.body;
    const settings = await Settings.findOneAndUpdate({}, newSettings);
    return settings;
  } catch (err) {
    throw boom.boomify(err);
  }
};
