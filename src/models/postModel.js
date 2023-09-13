import mongoose from 'mongoose';
import { ObjectId } from '@fastify/mongodb';

var postSchema = mongoose.Schema({
  userId: ObjectId,
  imageUrl: String,
  caption: String,
  category: String,
  createdAt: Object,
  reactions: Array,
  location: mongoose.Schema.Types.Mixed,
});

export default mongoose.model('Post', postSchema);
