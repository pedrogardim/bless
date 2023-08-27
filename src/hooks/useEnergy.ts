import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { useDispatch, useSelector } from 'react-redux';
import { setAppStatusVar } from 'store/appStatusSlice';
import { updateUserEnergy } from 'store/appUserSlice';
import { scheduleDailyClaimNotifications } from 'utils/notificationsUtils';
import { EnergyActionKey, EnergyActions } from 'types/energy';

import * as Analytics from 'expo-firebase-analytics';

const energyActions: EnergyActions = {
  like: { operation: 'add', value: -5 },
  dislike: { operation: 'add', value: -5 },
  revealLike: { operation: 'add', value: -5 },
  changeSortMode: { operation: 'add', value: -10 },
  reloadRecomendations: { operation: 'add', value: -10 },
  recharge: { operation: 'set', value: 50 }
};

interface UseEnergyArgs {
  claimCheckInterval?: boolean;
}

const useEnergy = ({ claimCheckInterval = false }: UseEnergyArgs = {}) => {
  const [isClaimReady, setIsClaimReady] = useState(false);
  const { nextClaim } = useSelector(state => state.appStatus.appStatus);
  const { appUser } = useSelector((state: any) => state.appUser);
  const { energyLevel } = appUser;
  const router = useRouter();
  const dispatch = useDispatch();

  const checkIsClaimReady = useCallback(
    () => Date.now() > nextClaim,
    [nextClaim]
  );

  const updateEnergy = (action: EnergyActionKey) => {
    const { operation, value } = energyActions[action as keyof EnergyActions];
    let energyLeft = energyLevel;
    switch (operation) {
      case 'add':
        energyLeft = energyLevel + value;
        Analytics.logEvent(value > 0 ? 'energy_earned' : 'energy_spent', {
          value,
          operation,
          currentEnergy: energyLevel
        });
        if (energyLeft < 0) {
          router.push({
            pathname: 'modal/myenergy',
            params: { lowEnergyBlocked: true }
          });
          Analytics.logEvent('energy_not_enough', {
            value,
            operation,
            currentEnergy: energyLevel
          });
          return energyLeft;
        }
        break;
      case 'set':
        energyLeft = value;
        Analytics.logEvent('energy_recharged', {
          currentEnergy: energyLevel
        });
    }

    dispatch(updateUserEnergy(appUser._id, energyLeft));
    return energyLeft;
  };

  const rescheduleClaim = () => {
    setIsClaimReady(false);
    const nextClaimTimestamp =
      Date.now() + (24 + (Math.random() * 6 - 3)) * 60 * 60 * 1000;

    scheduleDailyClaimNotifications(nextClaimTimestamp);
    dispatch(setAppStatusVar({ key: 'nextClaim', value: nextClaimTimestamp }));
  };

  const recharge = () => {
    if (!(checkIsClaimReady() && energyLevel < 50)) return;
    rescheduleClaim();
    updateEnergy('recharge');
  };

  useEffect(() => {
    if (isClaimReady && energyLevel >= 50) {
      Analytics.logEvent('energy_claim_not_needed', {
        currentEnergy: energyLevel
      });
      rescheduleClaim();
    }
  }, [isClaimReady]);

  useEffect(() => {
    if (!claimCheckInterval) return;
    const intervalId = setInterval(() => {
      setIsClaimReady(checkIsClaimReady());
    }, 1000);

    return () => clearInterval(intervalId);
  }, [energyLevel, nextClaim]);

  useEffect(() => {
    setIsClaimReady(checkIsClaimReady());
  });

  return {
    energyLevel,
    canBeClaimed: isClaimReady && energyLevel < 50,
    updateEnergy,
    rescheduleClaim,
    recharge
  };
};
export default useEnergy;
