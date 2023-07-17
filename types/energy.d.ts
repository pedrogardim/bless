export interface EnergyAction {
  operation: 'add' | 'set';
  value: number;
}

export type EnergyActionKey = 'like' | 'dislike' | 'recharge';

export interface EnergyActions {
  like: EnergyAction;
  dislike: EnergyAction;
  recharge: EnergyAction;
}
