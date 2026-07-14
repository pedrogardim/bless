import { HydratedDocument, Schema, model } from "mongoose";
import { User } from "@bless/types/user/type";

export type UserDocument = HydratedDocument<User>;

export const userSchema = new Schema<User>({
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
  location: {
    type: {
      type: String,
      enum: ["Point"],
      default: "Point",
    },
    coordinates: {
      type: [Number],
      default: [0, 0],
    },
  },
  plan: String,
  planExpirationDate: Date,
  expoPushTokens: Array,
  fbId: String,
  socialAuthType: String,
  referrerId: Schema.Types.Mixed,
  affiliateUrl: String,
  platform: String,
  createdAt: { type: Date, default: Date.now },
  lastLoginAt: { type: Date, default: Date.now },
  lastActivityAt: { type: Date, default: Date.now },
  energyLevel: Number,
  affinity: Number,
  distance: Number,
  matchesCount: Number,
  recommendations: Array,
});

userSchema.index({ location: "2dsphere" });

export default model<User>("User", userSchema);

// Setup schema
const deletedUserSchema = new Schema({
  user: userSchema,
  matches: [Object],
  relations: [Object],
  deletedBy: String,
  deletedAt: Date,
});

// Export Contact model
export const DeletedUser = model("DeletedUser", deletedUserSchema);
