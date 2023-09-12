import mongoose from 'mongoose';
import { ObjectId } from '@fastify/mongodb';

var messageSchema = mongoose.Schema({
  userId: ObjectId,
  imageUrl: String,
  caption: String,
  interest: String,
  createdAt: Object,
  reactions: Array,
  location: mongoose.Schema.Types.Mixed,
});

export default mongoose.model('Post', messageSchema);
