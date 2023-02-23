import mongoose from 'mongoose';
import Ad from '../models/adModel.js';
import { getInsertCardsInterval } from './settingsController.js';

const adInterval = getInsertCardsInterval();

export const getAds = async (req, res) => {
  try {
    const ads = await Ad.find();
    return ads;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const getAdsForUser = async arrLength => {
  try {
    const ads = await Ad.aggregate([
      { $match: { active: true, validThru: { $gt: new Date() } } },
      { $project: { imageUrl: 1, linkUrl: 1 } },
    ]).limit(Math.floor(arrLength / adInterval));
    console.log(ads);
    return ads;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const insertAdCards = async cardArray => {
  const ads = await getAdsForUser(cardArray.length);

  cardArray.forEach((_, index) => {
    if (index % (adInterval + 1) === adInterval) {
      console.log((index - 1) / adInterval);
      cardArray.splice(index, 0, {
        adCard: true,
        ...ads[Math.floor(Math.random() * ads.length)],
      });
    }
  });
};
