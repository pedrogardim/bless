import React, { useEffect, useCallback } from 'react';
import * as Location from 'expo-location';
import { useSelector, useDispatch } from 'react-redux';
import { updateUser } from '../../store/appUserSlice';

const useUpdateLocation = () => {
  const dispatch = useDispatch();
  const { appUser } = useSelector(state => state.appUser);

  const getLocation = useCallback(async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      console.log('Permission to access location was denied');
      return;
    }
    const { coords } = await Location.getCurrentPositionAsync({});
    if (
      !appUser.location ||
      appUser.location.coordinates[0] !== coords.longitude ||
      appUser.location.coordinates[1] !== coords.latitude
    ) {
      const newUser = {
        ...appUser,
        location: {
          type: 'Point',
          coordinates: [coords.longitude, coords.latitude],
        },
      };
      dispatch(updateUser(appUser._id, newUser));
    }
  }, [dispatch, appUser]);

  useEffect(() => {
    getLocation();
  }, [getLocation]);
};

export default useUpdateLocation;
