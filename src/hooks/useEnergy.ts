import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { useDispatch, useSelector } from 'react-redux';
import { setAppStatusVar } from 'store/appStatusSlice';
import { updateUserEnergy } from 'store/appUserSlice';
import { scheduleDailyClaimNotification } from 'utils/notificationsUtils';
import { EnergyActionKey, EnergyActions } from 'types/energy';

const energyActions: EnergyActions = {
  like: { operation: 'add', value: -5 },
  dislike: { operation: 'add', value: -5 },
  revealLike: { operation: 'add', value: -5 },
  changeSortMode: { operation: 'add', value: -10 },
  reloadRecomendations: { operation: 'add', value: -25 },
  recharge: { operation: 'set', value: 50 }
};

interface UseEnergyArgs {
  claimCheckInterval?: boolean;
}

const useEnergy = ({ claimCheckInterval = false }: UseEnergyArgs = {}) => {
  const [canBeClaimed, setCanBeClaimed] = useState(false);
  const { lastClaimed } = useSelector(state => state.appStatus.appStatus);
  const { appUser } = useSelector((state: any) => state.appUser);
  const { energyLevel } = appUser;
  const router = useRouter();
  const dispatch = useDispatch();

  const checkClaim = () =>
    (+new Date() - lastClaimed) / (1000 * 3600) > 24 && energyLevel < 50;
  // +new Date() - lastClaimed > 10 * 1000;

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

  const recharge = () => {
    if (!checkClaim()) return;
    scheduleDailyClaimNotification();
    setCanBeClaimed(false);
    dispatch(setAppStatusVar({ key: 'lastClaimed', value: +new Date() }));
    updateEnergy('recharge');
  };

  useEffect(() => {
    if (canBeClaimed && energyLevel >= 50) {
      scheduleDailyClaimNotification();
      setCanBeClaimed(false);
      dispatch(setAppStatusVar({ key: 'lastClaimed', value: +new Date() }));
    }
  }, [canBeClaimed]);

  useEffect(() => {
    if (!claimCheckInterval) return;
    const intervalId = setInterval(() => {
      setCanBeClaimed(checkClaim());
    }, 30000);

    return () => clearInterval(intervalId);
  }, [energyLevel, lastClaimed]);

  useEffect(() => {
    setCanBeClaimed(checkClaim());
  });

  return {
    energyLevel,
    updateEnergy,
    canBeClaimed,
    recharge
  };
};
export default useEnergy;
