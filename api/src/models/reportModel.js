import mongoose from 'mongoose';
import { ObjectId } from '@fastify/mongodb';

var reportSchema = mongoose.Schema({
  targetId: ObjectId,
  reporterId: ObjectId,
  matchId: ObjectId,
  message: String,
  createdAt: Date,
});

export default mongoose.model('Report', reportSchema);
