import mongoose from 'mongoose';

// Setup schema
var settingsSchema = mongoose.Schema({
  plans: {
    free: {
      allowedDailySwipes: Number,
      swipesBetweenAds: Number,
    },
  },
});

// Export Contact model
export default mongoose.model('Settings', settingsSchema);
