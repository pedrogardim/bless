import { z } from "zod";

const profileSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  bio: z.string(),
  faithDescription: z.string(),
  images: z.array(z.string()),
  gender: z.string(),
  birthday: z.date(),
  children: z.boolean(),
  interests: z.array(z.string()),
  church: z.string(),
  maritalStatus: z.string(),
  drinkingHabits: z.string(),
});

const preferencesSchema = z.object({
  invisibleMode: z.boolean(),
  blockSuggestion: z.boolean(),
  blockInstant: z.boolean(),
  pushOnMessage: z.boolean(),
  pushOnLike: z.boolean(),
  pushOnConnect: z.boolean(),
});

const filterSchema = z.object({
  distance: z.number(),
  ageRange: z.array(z.number()),
  relationship: z.string(),
  showGender: z.string(),
  children: z.string(),
  sortMode: z.union([z.literal("affinity"), z.literal("distance")]),
});

const rewardsSchema = z.object({
  extraInterests: z.boolean(),
  extraImages: z.boolean(),
  completedBio: z.boolean(),
  maritalStatus: z.boolean(),
  drinkingHabits: z.boolean(),
  firstLikeReceived: z.date().optional(),
  firstConnection: z.date().optional(),
});

const locationSchema = z.object({
  type: z.string(),
  coordinates: z.array(z.number()),
});

export const userSchema = z.object({
  _id: z.string(),
  email: z.string().email(),
  profile: profileSchema,
  preferences: preferencesSchema,
  filter: filterSchema,
  rewards: rewardsSchema,
  goldUntil: z.date().optional(),
  location: locationSchema,
  plan: z.string(),
  planExpirationDate: z.date().optional(),
  expoPushTokens: z.array(z.string()),
  fbId: z.string().optional(),
  socialAuthType: z.string().optional(),
  referrerId: z.string(),
  affiliateUrl: z.string().url().optional(),
  platform: z.string().optional(),
  createdAt: z.date(),
  lastLoginAt: z.date().optional(),
  lastActivityAt: z.date().optional(),
  energyLevel: z.number().optional(),
  affinity: z.number().optional(),
  distance: z.number().optional(),
  postsCount: z.number().optional(),
  matchesCount: z.number().optional(),
  recommendations: z.array(z.string()).optional(),
  language: z.string().optional()
});
