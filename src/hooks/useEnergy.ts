import { useRouter } from 'expo-router';
import { useDispatch, useSelector } from 'react-redux';
import { updateUserEnergy } from 'store/appUserSlice';
import { EnergyActionKey, EnergyActions } from 'types/energy';

const energyActions: EnergyActions = {
  like: { operation: 'add', value: -5 },
  dislike: { operation: 'add', value: -5 },
  revealLike: { operation: 'add', value: -5 },
  changeSortMode: { operation: 'add', value: -10 },
  reloadRecomendations: { operation: 'add', value: -25 },
  recharge: { operation: 'set', value: 50 }
};

const useEnergy = () => {
  const { appUser } = useSelector((state: any) => state.appUser);
  const { energyLevel } = appUser;
  const router = useRouter();
  const dispatch = useDispatch();

  const updateEnergy = (action: EnergyActionKey) => {
    const { operation, value } = energyActions[action as keyof EnergyActions];
    let energyLeft = energyLevel;
    switch (operation) {
      case 'add':
        energyLeft = energyLevel + value;
        if (energyLeft < 0) {
          router.push({
            pathname: 'modal/myenergy',
            params: { lowEnergyBlocked: true }
          });
          return energyLeft;
        }
        break;
      case 'set':
        energyLeft = value;
    }
    dispatch(updateUserEnergy(appUser._id, energyLeft));
    return energyLeft;
  };
  return {
    energyLevel,
    updateEnergy
  };
};
export default useEnergy;
