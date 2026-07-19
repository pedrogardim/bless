import { User } from "./type";

export const mockUser: User = {
  _id: "668834888888888888888888",
  email: "redacted@example.com",
  filter: {
    children: "none",
    distance: 10,
    ageRange: [18, 30],
    relationship: "single",
    showGender: "female",
    sortMode: "distance",
  },
  profile: {
    firstName: "John",
    lastName: "Doe",
    gender: "male",
    birthday: new Date("1990-01-01"),
    children: false,
    bio: "I am a software engineer",
    faithDescription: "I am a Christian",
    images: [
      "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1600",
      "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=1600",
    ],
    interests: ["reading", "traveling", "cooking"],
    church: "First Baptist Church",
    maritalStatus: "single",
    drinkingHabits: "none",
  },
  preferences: {
    invisibleMode: false,
    blockSuggestion: false,
    blockInstant: false,
    pushOnMessage: true,
    pushOnLike: true,
    pushOnConnect: true,
  },
  rewards: {
    extraInterests: false,
    extraImages: false,
    completedBio: false,
    maritalStatus: false,
    drinkingHabits: false,
  },
  location: {
    type: "Point",
    coordinates: [-46.633308, -23.55052],
  },
  referrerId: "",
  language: "en",
  createdAt: new Date(),
  lastLoginAt: new Date(),
  lastActivityAt: new Date(),
  energyLevel: 50,
  plan: "standard",
  planExpirationDate: new Date(),
  expoPushTokens: [],
};

export const permissiveFilters: User["filter"] = {
  children: "any" as const,
  distance: 9999999999,
  ageRange: [0, 999],
  relationship: "any" as const,
  showGender: "any" as const,
  sortMode: "affinity" as const,
};
