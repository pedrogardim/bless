import mongoose from 'mongoose';
import boom from 'boom';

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
      { $project: { imageUrl: 1, linkUrl: 1, type: 1 } },
    ]).limit(Math.ceil(arrLength / adInterval));
    return ads;
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const insertAdCards = async cardArray => {
  const ads = await getAdsForUser(cardArray.length);

  const newArray = [];
  let adIndex = 0;

  for (let index = 0; index < cardArray.length; index++) {
    const hasToInsertAd = index % adInterval === adInterval - 1;
    newArray.push(cardArray[index]);
    if (hasToInsertAd) {
      newArray.push({ adCard: true, ...ads[adIndex] });
      adIndex++;
    }
  }

  return newArray;
};
