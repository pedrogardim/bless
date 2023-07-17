export type EnergyActionKey = 'like' | 'dislike' | 'recharge';

export interface EnergyAction {
  operation: 'add' | 'set';
  value: number;
}

export interface EnergyActions {
  [key in EnergyActionKey]: EnergyAction;
}
