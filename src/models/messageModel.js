import mongoose from 'mongoose';
import { ObjectId } from '@fastify/mongodb';

// Setup schema
var messageSchema = mongoose.Schema({
  conversationId: ObjectId,
  text: String,
  createdAt: Date,
  userId: Object,
  sent: Boolean,
  received: Boolean,
  location: Object,
  image: String,
  audio: String,
});

export default mongoose.model('Message', messageSchema);
