import mongoose from "mongoose";

// Setup schema
export const userSchema = mongoose.Schema({
  email: String,
  profile: {
    firstName: String,
    lastName: String,
    bio: String,
    faithDescription: String,
    images: Array,
    gender: String,
    birthday: Date,
    children: Boolean,
    interests: Array,
    church: String,
    maritalStatus: String,
    drinkingHabits: String,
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
    distance: Number,
    ageRange: Array,
    relationship: String,
    showGender: String,
    children: String,
    sortMode: String,
  },
  rewards: {
    extraInterests: Boolean,
    extraImages: Boolean,
    completedBio: Boolean,
    maritalStatus: Boolean,
    drinkingHabits: Boolean,
    firstLikeReceived: Date,
    firstConnection: Date,
  },
  goldUntil: Date,
  location: mongoose.Schema.Types.Mixed,
  plan: String,
  planExpirationDate: Date,
  expoPushTokens: Array,
  fbId: String,
  socialAuthType: String,
  referrerId: mongoose.Schema.Types.Mixed,
  affiliateUrl: String,
  platform: String,
  createdAt: Date,
  lastLoginAt: Date,
  lastActivityAt: Date,
  energyLevel: Number,
  affinity: Number,
  distance: Number,
  postsCount: Number,
  matchesCount: Number,
  recommendations: Array,
});

export const User = mongoose.model("User2", userSchema);

export default User;
