import React from 'react';
import { View } from 'react-native';
import { useDispatch } from 'react-redux';
import { logoutUser } from '@store/appUserSlice';
import { Button, Container, Text } from 'uikit';
import { useSelector } from 'react-redux';
import { useRouter } from 'expo-router';

export default function EditProfile() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { appUser } = useSelector(state => state.appUser);

  const onLogout = async () => {
    await dispatch(logoutUser(appUser));
    router.replace('/login');
  };

  return (
    <Container className="justify-between">
      <View className="flex-row justify-center">
        <Text size="h3" bold>
          Editar perfil
        </Text>
      </View>
      <Button label="Logout" block variant="secondary" onPress={onLogout} />
    </Container>
  );
}
