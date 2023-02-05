import mongoose from 'mongoose';

// Setup schema
var messageSchema = mongoose.Schema({
  conversationId: Object,
  text: String,
  createdAt: Date,
  userId: Object,
  sent: Boolean,
  received: Boolean,
  location: Object,
  image: String,
});

export default mongoose.model('Message', messageSchema);
