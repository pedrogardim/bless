import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useSelector, useDispatch } from 'react-redux';
import { useUpdateUser } from 'modules/user/useUpdateUser';
import { setProfilingUserKey, setProfilingUser } from 'store/profilingSlice';
import checkValidation from 'utils/checkValidation';
import { deepEqual } from 'utils/deepEqual';
import useRewards from 'hooks/useRewards';
import { useCurrentUser } from 'modules/user/useCurrentUser';

const useProfileForm = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const router = useRouter();

  const appUser = useCurrentUser();
  const { mutateAsync: updateUser } = useUpdateUser();

  const { profilingUser } = useSelector(state => state.profilingUser);
  const [errors, setErrors] = useState({});
  const isModified = useRef(false);
  const { checkRewards } = useRewards();

  const onSave = async () => {
    const updatedRewardsAndEnergy = checkRewards(profilingUser);
    // TODO: THIS IS NOT SAFE
    await updateUser({
      id: appUser._id,
      data: { ...profilingUser, ...updatedRewardsAndEnergy }
    });

    isModified.current = false;
    router.back();
  };

  const onChange = (key, value) => {
    dispatch(setProfilingUserKey({ key, value }));
    isModified.current = true;
    let error = checkValidation(key, value);
    setErrors(prev => {
      const newErrors = { ...prev };
      if (error) {
        newErrors[key] = t(`validation.${error}`);
      } else {
        delete newErrors[key];
      }
      return newErrors;
    });
  };

  useEffect(() => {
    isModified.current = !deepEqual(appUser, profilingUser);
  }, [profilingUser, appUser]);

  useEffect(() => {
    dispatch(setProfilingUser(appUser));
  }, [appUser]);

  return {
    user: profilingUser,
    errors,
    isModified,
    onChange,
    onSave
  };
};

export default useProfileForm;
