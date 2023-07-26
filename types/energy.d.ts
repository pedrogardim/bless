export type EnergyActionKey =
  | 'like'
  | 'dislike'
  | 'revealLike'
  | 'recharge'
  | 'reloadRecomendations'
  | 'changeSortMode';

export interface EnergyAction {
  operation: 'add' | 'set';
  value: number;
}

export interface EnergyActions {
  [key in EnergyActionKey]: EnergyAction;
}
