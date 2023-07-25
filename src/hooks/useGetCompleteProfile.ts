import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { authRequest } from 'utils/http';
import { setAppStatusVar } from 'store/appStatusSlice';
import { useRouter } from 'expo-router';

interface useGetCompleteProfileParams {
  userId?: string;
  modal?: boolean;
}

const useGetCompleteProfile = ({
  userId,
  modal
}: useGetCompleteProfileParams) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [userData, setUserData] = useState(null);

  const loadUserData = async (_id: string) => {
    setIsLoading(true);
    const response = await authRequest(`users/${_id}`);
    setUserData(response.data);
    setIsLoading(false);
    if (modal) {
      dispatch(
        setAppStatusVar({
          key: 'userProfile',
          value: response.data
        })
      );
      router.push('/modal/userprofile');
    }
    return response.data;
  };

  useEffect(() => {
    userId && loadUserData(userId);
  }, [userId]);

  return {
    userData,
    isLoading,
    loadUserData
  };
};

export default useGetCompleteProfile;
