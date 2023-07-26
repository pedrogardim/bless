import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateUserEnergy } from 'store/appUserSlice';
import { EnergyActionKey, EnergyActions } from 'types/energy';

const energyActions: EnergyActions = {
  like: { operation: 'add', value: -5 },
  dislike: { operation: 'add', value: -5 },
  revealLike: { operation: 'add', value: -5 },
  changeSortMode: { operation: 'add', value: -10 },
  reloadRecomendations: { operation: 'add', value: -10 },
  recharge: { operation: 'set', value: 50 }
};

const useEnergy = () => {
  const { appUser } = useSelector((state: any) => state.appUser);
  const [energyLevel, setEnergyLevel] = useState<number>(
    appUser.energyLevel || 50
  );
  const dispatch = useDispatch();
  useEffect(() => {
    // TODO: remove || 50 after integrations
    setEnergyLevel(appUser.energyLevel || 50);
  }, [appUser]);
  const updateEnergy = (action: EnergyActionKey) => {
    const { operation, value } = energyActions[action as keyof EnergyActions];
    let leftEnergy = energyLevel;
    switch (operation) {
      case 'add':
        leftEnergy = energyLevel + value;
        break;
      case 'set':
        leftEnergy = value;
    }
    dispatch(updateUserEnergy(appUser._id, leftEnergy));
    setEnergyLevel(leftEnergy);
  };
  return {
    energyLevel,
    setEnergyLevel,
    updateEnergy
  };
};
export default useEnergy;
