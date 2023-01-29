import React, { useEffect } from 'react';
import { View } from 'react-native';
import { Text, Button } from 'react-native-paper';

import { useSelector, useDispatch } from 'react-redux';
import { loadUser, setUser } from '../../../store/userSlice';

import styles from './styles';

const SwipeScreen = () => {
  const { user } = useSelector(state => state.user);
  const dispatch = useDispatch();

  useEffect(() => {
    console.log('user', user);
  }, [user]);

  return (
    <View style={styles.container}>
      <Text>SwipeScreen</Text>
    </View>
  );
};
export default SwipeScreen;
