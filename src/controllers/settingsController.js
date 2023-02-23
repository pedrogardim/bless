import mongoose from 'mongoose';
import Settings from '../models/settingsModel.js';

export const getSettings = async (req, res) => {
  try {
    const settings = await Settings.findOne();
    return settings;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const getDailySwipesLimit = () => +process.env.DAILY_SWIPES;
