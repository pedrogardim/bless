import { useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateUser } from '../../store/appUserSlice';

import {
  getLocation,
  getExpoPushToken,
  useNotificationsListeners,
} from '../../utils/initUtils';

const useAppInit = () => {
  const dispatch = useDispatch();
  const { appUser } = useSelector(state => state.appUser);
  useNotificationsListeners();

  const initApp = useCallback(async () => {
    console.log('appInit');
    const location = await getLocation();
    const token = await getExpoPushToken();
    console.log(token, location);
    // dispatch(updateUser());
  }, []);

  useEffect(() => {
    initApp();
  }, [initApp]);
};

export default useAppInit;
