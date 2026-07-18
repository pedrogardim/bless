import { EnergyActions, EnergyRewards } from "@bless/types/energy/type";

export const energyActions: EnergyActions = {
  like: { operation: "add", value: -10 },
  dislike: { operation: "add", value: -10 },
  superlike: { operation: "add", value: -10 },
  revealLike: { operation: "add", value: -10 },
  changeSortMode: { operation: "add", value: -10 },
  reloadRecomendations: { operation: "add", value: -10 },
  recharge: { operation: "set", value: 50 },
  fullRecharge: { operation: "set", value: 100 },
  newConnection: { operation: "add", value: 10 },
};

export const energyRewards: EnergyRewards = {
  extraInterests: { value: 30, target: 5, field: "interests" },
  extraImages: { value: 30, target: 3, field: "images" },
  completedBio: { value: 10, field: "bio" },
  maritalStatus: { value: 10, field: "maritalStatus" },
  drinkingHabits: { value: 10, field: "drinkingHabits" },
};
