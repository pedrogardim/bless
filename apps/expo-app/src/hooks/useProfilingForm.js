import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useSelector, useDispatch } from 'react-redux';
import { logEvent } from 'utils/analyticsUtils';
import { setProfilingUserKey } from 'store/profilingSlice';
import { birthdayToYearAge } from 'utils';
import checkValidation from 'utils/checkValidation';
import useEnergy from './useEnergy';
import { useCurrentUser } from 'modules/user/useCurrentUser';
import { useUpdateUser } from 'modules/user/useUpdateUser';

const useProfilingForm = (...fields) => {
  const router = useRouter();
  const [errors, setErrors] = useState({});
  const [isModified, setIsModified] = useState({});
  const appUser = useCurrentUser();
  const { profilingUser } = useSelector(state => state.profilingUser);
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { rescheduleClaim } = useEnergy();
  const { mutateAsync: updateUser } = useUpdateUser();

  useEffect(() => {
    fields.forEach(field =>
      validate(
        field,
        field === 'relationship'
          ? profilingUser.filter[field]
          : profilingUser.profile[field]
      )
    );
  }, [appUser]);

  const onChange = (field, newValue) => {
    validate(field, newValue);
    dispatch(setProfilingUserKey({ key: field, value: newValue }));
    if (
      (field === 'firstName' ||
        field === 'lastName' ||
        field === 'faithDescription') &&
      newValue.length <= 3
    )
      return;
    setIsModified(prev => ({ ...prev, [field]: true }));
  };

  const onSubmit = async newRoute => {
    setIsModified(prev => {
      let newModified = { ...prev };
      fields.forEach(field => (newModified[field] = true));
      return newModified;
    });
    // setTimeout(isValid && router.push(route), 500);
    console.log('errors', errors);
    Object.values(errors).length === 0 && router.push(newRoute);
  };

  const onProfilingDone = async () => {
    const userAge = birthdayToYearAge(profilingUser.profile.birthday);
    const userFilter = {
      showGender:
        profilingUser.profile?.showGender ||
        profilingUser.profile?.gender === 'female'
          ? 'male'
          : 'female',
      distance: profilingUser.filter?.distance || 99999,
      ageRange: profilingUser.filter?.ageRange || [
        userAge - 5 < 18 ? 18 : userAge - 5,
        userAge + 5
      ],
      relationship: profilingUser.filter?.relationship,
      children: profilingUser.filter?.children || 'any',
      sortMode: profilingUser.filter?.sortMode || 'affinity'
    };

    const userPreferences = {
      invisibleMode: profilingUser.preferences?.invisibleMode || false,
      blockSuggestion: profilingUser.preferences?.blockSuggestion || false,
      blockInstant: profilingUser.preferences?.blockInstant || false,
      pushOnMessage: profilingUser.preferences?.pushOnMessage || true,
      pushOnLike: profilingUser.preferences?.pushOnLike || true,
      pushOnConnect: profilingUser.preferences?.pushOnConnect || true
    };

    const userRewards = {
      extraInterests: profilingUser.rewards?.extraInterests || false,
      extraImages: profilingUser.rewards?.extraImages || false,
      completedBio: profilingUser.rewards?.completedBio || false,
      maritalStatus: profilingUser.rewards?.maritalStatus || false,
      drinkingHabits: profilingUser.rewards?.drinkingHabits || false,
      firstLikeReceived: profilingUser.rewards?.firstLikeReceived || undefined,
      firstConnection: profilingUser.rewards?.firstConnection || undefined
    };

    const userData = {
      ...profilingUser,
      rewards: userRewards,
      preferences: userPreferences,
      filter: userFilter,
      plan: profilingUser.plan || 'free',
      energyLevel: profilingUser.energyLevel || 50
    };

    logEvent('profiling_completed');

    rescheduleClaim();
    await updateUser({ id: appUser._id, data: userData });
    router.replace('/main/discover');
  };

  const validate = useCallback(
    (key, newValue) => {
      console.log('validate', key, newValue);
      let error = checkValidation(key, newValue);
      setErrors(prev => {
        const newErrors = { ...prev };
        if (error) {
          newErrors[key] = t(`validation.${error}`);
        } else {
          delete newErrors[key];
        }
        return newErrors;
      });
    },
    [t]
  );

  return {
    user: profilingUser,
    errors,
    errorMessage: errors[fields[0]] || '',
    isModified,
    onChange,
    onSubmit,
    onProfilingDone
  };
};

export default useProfilingForm;
