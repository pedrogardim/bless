import { useState, useEffect } from 'react';
import { authRequest } from 'utils/http';

const useGetCompleteProfile = (userId?: string) => {
  const [isLoading, setIsLoading] = useState(false);
  const [userData, setUserData] = useState(null);

  const loadUserData = async (_id: string) => {
    setIsLoading(true);
    const response = await authRequest(`users/${_id}`);
    setUserData(response.data);
    setIsLoading(false);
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
