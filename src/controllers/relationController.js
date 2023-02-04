import mongoose from 'mongoose';
import Relation from '../models/relationModel.js';

export const addRelation = async (req, res) => {
  try {
    let { userId, itemId, type } = req.body;
    userId = mongoose.Types.ObjectId(userId);
    itemId = mongoose.Types.ObjectId(itemId);

    // console.log('relation', userId, itemId, type);

    const relation = await Relation.updateOne(
      { _id: userId },
      { $push: { swipes: { uid: itemId, type: type, createdAt: new Date() } } },
      { upsert: true },
    );
    return relation;
  } catch (err) {
    throw boom.boomify(err);
  }
};
