import mongoose from 'mongoose';

// AdStats Schema
var adStatsSchema = mongoose.Schema({
  createdAt: Date,
  view: Boolean,
  click: Boolean,
  userId: String,
  location: mongoose.Schema.Types.Mixed,
});

// Ad Schema
var adSchema = mongoose.Schema({
  name: String,
  createdAt: Date,
  active: Boolean,
  validThru: Date,
  imageUrl: String,
  linkUrl: String,
  type: String,
  stats: [adStatsSchema],
});

// Export Contact model
export default mongoose.model('Ad', adSchema);
