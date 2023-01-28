import React, { useEffect } from 'react';
import { View } from 'react-native';
import { Text, Button } from 'react-native-paper';


import { useSelector, useDispatch } from 'react-redux';
import { getUser, storeUser } from '../../../store/userSlice';

import styles from './styles';

const SwipeScreen = () => {
const {user} = useSelector((state) => state.user);
  const dispatch = useDispatch();

  useEffect(() => {
    console.log("user",user);
  },[user])


  return (
    <View style={styles.container}>
      <Text>SwipeScreen</Text>
      <Button
        onPress={()=>dispatch(getUser('5cd31a95fd816b834d5c0c7b'))}
        mode="contained"
      >
        Get User name
      </Button>
      <Button
        onPress={()=>dispatch(storeUser({_id: "5cd31a95fd816b834d5c0cxx",first_name:"Anderson"}))}
        mode="contained"
      >
        Set User name
      </Button>
      <Text>First name: {user?.first_name}</Text>
    </View>
  );
};
export default SwipeScreen;
