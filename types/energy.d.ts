export type EnergyActionKey =
  | 'like'
  | 'dislike'
  | 'recharge'
  | 'changeSortMode';

export interface EnergyAction {
  operation: 'add' | 'set';
  value: number;
}

export interface EnergyActions {
  [key in EnergyActionKey]: EnergyAction;
}
