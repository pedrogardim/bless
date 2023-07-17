import mongoose from 'mongoose';

// Setup schema
export const userSchema = mongoose.Schema({
  name: String,
  lastname: String,
  email: String,
  location: mongoose.Schema.Types.Mixed,
  profile: {
    place: String,
    faithDescription: String,
    bio: String,
    images: Array,
    job: String,
    gender: String,
    birthday: Date,
    interests: Array,
    moreAboutMe: {
      church: Array,
      education: Array,
      civilStatus: Array,
      children: Array,
      drink: Array,
    },
  },
  preferences: {
    showMen: Boolean,
    showMe: Boolean,
    showWomen: Boolean,
    distance: Number,
    ageRange: Array,
    relationship: String,
  },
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
});

// Export Contact model
export default mongoose.model('User', userSchema);
