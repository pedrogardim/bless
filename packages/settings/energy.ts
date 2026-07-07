import { EnergyActions } from "@bless/types/energy/type";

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
