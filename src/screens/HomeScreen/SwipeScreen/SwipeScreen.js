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
      <Button
        onPress={() => dispatch(loadUser('5cd2c4ac316e120af4d5f2c0'))}
        mode="contained">
        Get User name
      </Button>
      <Button
        onPress={() =>
          dispatch(
            setUser({
              _id: '5cd31a95fd816b834d5c0cxx',
              first_name: 'Test name',
            }),
          )
        }
        mode="contained">
        Set User name
      </Button>
      <Text>userId: {user?._id}</Text>
      <Text>First name: {user?.first_name}</Text>
    </View>
  );
};
export default SwipeScreen;
