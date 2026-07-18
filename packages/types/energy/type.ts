export type EnergyActionKey =
  | "like"
  | "dislike"
  | "superlike"
  | "revealLike"
  | "recharge"
  | "fullRecharge"
  | "reloadRecomendations"
  | "changeSortMode"
  | "newConnection";

export interface EnergyAction {
  operation: "add" | "set";
  value: number;
}

export type EnergyActions = {
  [key in EnergyActionKey]: EnergyAction;
};

export type EnergyRewardKey =
  | "extraInterests"
  | "extraImages"
  | "completedBio"
  | "maritalStatus"
  | "drinkingHabits";

export interface EnergyReward {
  value: number;
  target?: number;
  field: string;
}

export type EnergyRewards = {
  [key in EnergyRewardKey]: EnergyReward;
};
