import React, { useEffect } from 'react';
import { View } from 'react-native';
import { Text, Button } from 'react-native-paper';

import { useSelector, useDispatch } from 'react-redux';
import { loadUser, setUser } from '../../../store/appUserSlice';

import styles from './styles';

const SwipeScreen = () => {
  const { appUser } = useSelector(state => state.appUser);
  const dispatch = useDispatch();

  useEffect(() => {
    console.log('SwipeScreen >> appUser', appUser);
  }, [appUser]);

  return (
    <View style={styles.container}>
      <Text>SwipeScreen</Text>
    </View>
  );
};
export default SwipeScreen;
