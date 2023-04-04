import mongoose from 'mongoose';

// Setup schema
var userSchema = mongoose.Schema({
  name: String,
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
  },
  plan: String,
  planExpirationDate: Date,
  expoPushTokens: Array,
  fbId: String,
  socialAuthType: String,
  createdAt: Date,
  lastLoginAt: Date,
  lastActivityAt: Date,
});

// Export Contact model
export default mongoose.model('User', userSchema);
