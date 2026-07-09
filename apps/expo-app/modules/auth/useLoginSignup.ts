import { LoginSignupUser } from '@bless/types/auth/schema';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { trpc } from 'modules/common/trpc';
import { Platform } from 'react-native';

export const useLoginSignup = () => {
  const loginSignupMutation = trpc.auth.loginSignup.useMutation({
    onSuccess: data => {
      AsyncStorage.setItem('jwtToken', data.jwtToken);
      // TODO: Remove
      // dispatch(setUser(data.user));
    }
  });

  const loginSignup = async (key: string, userData: Omit<LoginSignupUser, 'platform'>) => {
    return await loginSignupMutation.mutateAsync({
      key,
      userData: { ...userData, platform: Platform.OS }
    });
  };

  return loginSignup;
};
