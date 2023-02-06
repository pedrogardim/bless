import mongoose from 'mongoose';
import Ad from '../models/adModel.js';

export const getAds = async (req, res) => {
  try {
    const ads = await Ad.find();
    return ads;
  } catch (err) {
    throw boom.boomify(err);
  }
};
