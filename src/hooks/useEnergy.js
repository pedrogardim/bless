import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateUserEnergy } from '@store/appUserSlice';

const energyActions = {
  like: { operation: 'add', value: -5 },
  dislike: { operation: 'add', value: -5 },
  recharge: { operation: 'set', value: 50 },
};

const useEnergy = () => {
  const { appUser } = useSelector(state => state.appUser);
  const [energyLevel, setEnergyLevel] = useState(appUser.energyLevel);
  const dispatch = useDispatch();

  useEffect(() => {
    //TODO: remover  || 50 apos integracoes
    setEnergyLevel(appUser.energyLevel || 50);
  }, [appUser]);

  const updateEnergy = action => {
    const { operation, value } = energyActions[action];
    let leftEnergy;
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
    updateEnergy,
  };
};

export default useEnergy;
