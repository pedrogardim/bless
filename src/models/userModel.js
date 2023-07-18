import mongoose from 'mongoose';

// Setup schema
export const userSchema = mongoose.Schema({
  email: String,
  profile: {
    firstName: String,
    lastName: String,
    bio: String,
    images: Array,
    gender: String,
    birthday: Date,
    smoke: Boolean,
    children: Boolean,
    interests: Array,
  },
  preferences: {
    invisibleMode: Boolean,
    blockSuggestion: Boolean,
    blockInstant: Boolean,
    pushOnMessage: Boolean,
    pushOnLike: Boolean,
    pushOnConnect: Boolean,
  },
  filter: {
    showMen: Boolean,
    showMe: Boolean,
    showWomen: Boolean,
    distance: Number,
    ageRange: Array,
    relationship: String,
  },
  location: mongoose.Schema.Types.Mixed,
  plan: String,
  planExpirationDate: Date,
  expoPushTokens: Array,
  fbId: String,
  socialAuthType: String,
  affiliateId: String,
  platform: String,
  createdAt: Date,
  lastLoginAt: Date,
  lastActivityAt: Date,
  energyLevel: Number,
  affiliates: Array,
});

// Export Contact model
export default mongoose.model('User', userSchema);
