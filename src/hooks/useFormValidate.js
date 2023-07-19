import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useSelector, useDispatch } from 'react-redux';
import { updateUser } from '@store/appUserSlice';
import { setProfilingUserKey } from '@store/profilingSlice';
import { birthdayToYearAge } from '@utils';
import checkValidation from '@utils/checkValidation';

const useFormValidate = key => {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState(null);
  const [isValid, setIsValid] = useState(false);
  const [isTouched, setTouched] = useState(false);
  const [value, setValue] = useState();
  const { appUser } = useSelector(state => state.appUser);
  const { profilingUser } = useSelector(state => state.profilingUser);
  const dispatch = useDispatch();
  const { t } = useTranslation();

  useEffect(() => {
    validate(key, value);
  }, [value]);

  useEffect(() => {
    if (key === 'location' || key === 'expoPushTokens') {
      setValue(profilingUser[key]);
    } else if (key === 'relationship') {
      setValue(profilingUser.preferences[key]);
    } else {
      setValue(profilingUser.profile[key]);
    }
  }, [profilingUser, key]);

  const onChange = (field, newValue) => {
    setTouched(true);
    dispatch(setProfilingUserKey({ key: field, value: newValue }));
  };

  const onSubmit = async route => {
    validate(key, value);
    setTouched(true);
    // setTimeout(isValid && router.push(route), 500);
    isValid && router.push(route);
  };

  const onProfilingDone = async () => {
    const userAge = birthdayToYearAge(profilingUser.profile.birthday);
    const userFilter = {
      showMen: profilingUser.profile.gender === 'female',
      showWomen: profilingUser.profile.gender === 'male',
      distance: 99999,
      ageRange: [userAge - 5 < 18 ? 18 : userAge - 5, userAge + 5],
      relationship: profilingUser.preferences.relationship,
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
    (field, newValue) => {
      let error = checkValidation(field, newValue);
      setIsValid(!error);
      setErrorMessage(error ? t(`validation.${error}`) : null);
    },
    [t],
  );

  return {
    user: profilingUser,
    value,
    isValid,
    errorMessage,
    isTouched,
    onChange,
    onSubmit,
    onProfilingDone,
  };
};

export default useFormValidate;
