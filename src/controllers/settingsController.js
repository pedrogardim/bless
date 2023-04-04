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

export const updateSettings = async (req, res) => {
  try {
    const newSettings = req.body;
    const settings = await Settings.findOneAndUpdate({}, newSettings);
    return settings;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const getDailySwipesLimit = () => +process.env.DAILY_SWIPES;

export const getInsertCardsInterval = () => +process.env.INSERT_CARD_INTERVAL;
