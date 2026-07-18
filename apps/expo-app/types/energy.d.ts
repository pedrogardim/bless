export type EnergyActionKey =
  | 'like'
  | 'dislike'
  | 'revealLike'
  | 'recharge'
  | 'fullRecharge'
  | 'reloadRecomendations'
  | 'changeSortMode';

export interface EnergyAction {
  operation: 'add' | 'set';
  value: number;
}

export interface EnergyActions {
  [key in EnergyActionKey]: EnergyAction;
}

export type EnergyRewardKey =
  | 'extraInterests'
  | 'extraImages'
  | 'completedBio'
  | 'maritalStatus'
  | 'drinkingHabits';
export interface EnergyReward {
  value: number;
  target?: number;
  field: string;
}

export interface EnergyRewards {
  [key in EnergyRewardKey]: EnergyReward;
}
