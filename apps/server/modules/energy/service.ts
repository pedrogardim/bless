import { EnergyActionKey } from "@bless/types/energy/type";
import { User as IUser } from "@bless/types/user/type";
import { energyActions } from "@bless/settings/energy";
import User from "../user/model";
import { isUserGold } from "../user/service";

export const checkAndUpdateEnergy = async (user: IUser, action: EnergyActionKey) => {
  const { operation, value } = energyActions[action];
  let energyLeft = user.energyLevel as number;
  switch (operation) {
    case "add":
      energyLeft = energyLeft + value;
      if (energyLeft > energyActions.fullRecharge.value) {
        energyLeft = energyActions.fullRecharge.value;
      }
      if (energyLeft < 0 && !isUserGold(user)) {
        return { blocked: true };
      }
      if (energyLeft < 0 && isUserGold(user)) {
        energyLeft = energyActions.fullRecharge.value;
      }
      break;
    case "set":
      energyLeft = value;
  }
  await User.updateOne({ _id: user._id }, { $set: { energyLevel: energyLeft } });

  return { energyLeft };
};
