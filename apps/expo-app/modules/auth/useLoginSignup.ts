import { User } from '@bless/types/user/type';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { trpc } from 'modules/common/trpc';
import { Platform } from 'react-native';
import { useDispatch } from 'react-redux';
import { setUser } from 'store/appUserSlice';

export const useLoginSignup = () => {
  // TODO: Remove
  const dispatch = useDispatch();
  const loginSignupMutation = trpc.auth.loginSignup.useMutation({
    onSuccess: data => {
      AsyncStorage.setItem('jwtToken', data.jwtToken);
      // TODO: Remove
      dispatch(setUser(data.user));
    }
  });

  const loginSignup = async (key: string, userData: User) => {
    return await loginSignupMutation.mutateAsync({
      key,
      userData: { ...userData, platform: Platform.OS }
    });
  };

  return loginSignup;
};
