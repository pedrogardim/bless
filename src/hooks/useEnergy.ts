import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { useDispatch, useSelector } from 'react-redux';
import { setAppStatusVar } from 'store/appStatusSlice';
import { updateUserEnergy } from 'store/appUserSlice';
import { scheduleDailyClaimNotifications } from 'utils/notificationsUtils';
import { EnergyActionKey, EnergyActions } from 'types/energy';

import { logEvent } from 'utils/analyticsUtils';
import { isUserGold } from 'utils/planUtils';

const energyActions: EnergyActions = {
  like: { operation: 'add', value: -5 },
  dislike: { operation: 'add', value: -5 },
  revealLike: { operation: 'add', value: -5 },
  changeSortMode: { operation: 'add', value: -10 },
  reloadRecomendations: { operation: 'add', value: -10 },
  recharge: { operation: 'set', value: 50 },
  fullRecharge: { operation: 'set', value: 100 }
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

  const updateEnergy = (action: EnergyActionKey) => {
    const { operation, value } = energyActions[action as keyof EnergyActions];
    let energyLeft = energyLevel;
    let shouldUpdate = true;
    switch (operation) {
      case 'add':
        energyLeft = energyLevel + value;
        if (energyLeft < 0) {
          let { shouldBlock, preventUpdate } = handleLowEnergy(action);
          shouldUpdate = !preventUpdate;
          if (shouldBlock) return energyLeft;
        }
        logEvent(value > 0 ? 'energy_earned' : 'energy_spent', {
          value,
          operation,
          currentEnergy: energyLevel
        });
        break;
      case 'set':
        energyLeft = value;
        logEvent('energy_recharged', {
          currentEnergy: energyLevel
        });
    }

    if (shouldUpdate) dispatch(updateUserEnergy(appUser._id, energyLeft));
    return energyLeft;
  };

  const handleLowEnergy = (action: EnergyActionKey) => {
    const { operation, value } = energyActions[action as keyof EnergyActions];
    let shouldBlock = false;
    let preventUpdate = false;

    if (isUserGold(appUser)) {
      goldRecharge();
      preventUpdate = true;
    } else {
      router.push({
        pathname: '/modal/myenergy',
        params: { lowEnergyBlocked: true }
      });
      logEvent('energy_not_enough', {
        value,
        operation,
        currentEnergy: energyLevel
      });
      shouldBlock = true;
    }

    return { shouldBlock, preventUpdate };
  };

  //gold

  const goldRecharge = () => {
    updateEnergy('fullRecharge');
    logEvent('energy_gold_recharged', {});
    rescheduleClaim();
  };

  useEffect(() => {
    if (isUserGold(appUser) && energyLevel === 0) {
      goldRecharge();
    }
  }, [energyLevel, appUser]);

  //daily claim

  const checkIsClaimReady = useCallback(
    () => Date.now() > nextClaim,
    [nextClaim]
  );

  const recharge = () => {
    if (!(checkIsClaimReady() && energyLevel < 50)) return;
    rescheduleClaim();
    updateEnergy('recharge');
  };

  const rescheduleClaim = () => {
    setIsClaimReady(false);
    const nextClaimTimestamp =
      Date.now() + (24 + (Math.random() * 6 - 3)) * 60 * 60 * 1000;

    scheduleDailyClaimNotifications(nextClaimTimestamp);
    dispatch(setAppStatusVar({ key: 'nextClaim', value: nextClaimTimestamp }));
  };

  useEffect(() => {
    if (isClaimReady && energyLevel >= 50) {
      logEvent('energy_claim_not_needed', {
        currentEnergy: energyLevel
      });
      rescheduleClaim();
    }
  }, [isClaimReady, energyLevel]);

  useEffect(() => {
    if (!claimCheckInterval || isUserGold(appUser)) return;
    const intervalId = setInterval(() => {
      setIsClaimReady(checkIsClaimReady());
    }, 1000);

    return () => clearInterval(intervalId);
  }, [energyLevel, nextClaim, appUser]);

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
