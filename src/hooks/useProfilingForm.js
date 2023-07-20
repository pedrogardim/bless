import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useSelector, useDispatch } from 'react-redux';
import { updateUser } from '@store/appUserSlice';
import { setProfilingUserKey } from '@store/profilingSlice';
import { birthdayToYearAge } from '@utils';
import checkValidation from '@utils/checkValidation';

const useProfilingForm = (...fields) => {
  const router = useRouter();
  const [errors, setErrors] = useState({});
  const [isModified, setIsModified] = useState({});
  const { appUser } = useSelector(state => state.appUser);
  const { profilingUser } = useSelector(state => state.profilingUser);
  const dispatch = useDispatch();
  const { t } = useTranslation();

  console.log(profilingUser);

  useEffect(() => {
    fields.forEach(field => validate(field, profilingUser.profile[field]));
  }, [appUser]);

  const onChange = (field, newValue) => {
    validate(field, newValue);
    dispatch(setProfilingUserKey({ key: field, value: newValue }));
    if ((field === 'firstName' || field === 'lastName') && newValue.length <= 3)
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
    Object.values(errors).length === 0 && router.push(newRoute);
  };

  const onProfilingDone = async () => {
    const userAge = birthdayToYearAge(profilingUser.profile.birthday);
    const userFilter = {
      showMen: profilingUser.profile.gender === 'female',
      showWomen: profilingUser.profile.gender === 'male',
      distance: 99999,
      ageRange: [userAge - 5 < 18 ? 18 : userAge - 5, userAge + 5],
      relationship: profilingUser.filter.relationship,
    };

    const userPreferences = {
      invisibleMode: false,
      blockSuggestion: false,
      blockInstant: false,
      pushOnMessage: true,
      pushOnLike: true,
      pushOnConnect: true,
    };

    const userData = {
      ...profilingUser,
      preferences: userPreferences,
      filter: userFilter,
      plan: 'free',
    };

    await dispatch(updateUser(appUser._id, userData));
    router.replace('/main/discover');
  };

  const validate = useCallback(
    (key, newValue) => {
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
    [t],
  );

  return {
    user: profilingUser,
    errors,
    isModified,
    onChange,
    onSubmit,
    onProfilingDone,
  };
};

export default useProfilingForm;
