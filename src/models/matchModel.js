import mongoose from 'mongoose';

// Setup schema
var matchSchema = mongoose.Schema({
  match: Array,
  createdAt: Date,
  lastMessage: Object,
});

export default mongoose.model('Match', matchSchema);
