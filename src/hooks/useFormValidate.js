import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useSelector, useDispatch } from 'react-redux';
import { updateUser } from '@store/appUserSlice';
import { setProfilingUserKey } from '@store/profilingSlice';
import { birthdayToYearAge } from '@utils';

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

  const validateOnLoad = useCallback(() => {
    validate(key, value);
  }, [validate, key, value]);

  useEffect(() => {
    validateOnLoad();
  }, [validateOnLoad]);

  useEffect(() => {
    if (
      key === 'name' ||
      key === 'lastname' ||
      key === 'location' ||
      key === 'expoPushTokens'
    ) {
      setValue(profilingUser[key]);
    } else if (key === 'relationship') {
      setValue(profilingUser.preferences[key]);
    } else {
      setValue(profilingUser.profile[key]);
    }
  }, [profilingUser, key]);

  const onChange = (field, newValue) => {
    validate(field, newValue);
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
    const userPreferences = {
      showMe: true,
      showMen: profilingUser.profile.gender === 'female',
      showWomen: profilingUser.profile.gender === 'male',
      distance: 99999,
      ageRange: [userAge - 5 < 18 ? 18 : userAge - 5, userAge + 5],
      relationship: profilingUser.preferences.relationship,
    };

    const userData = {
      ...profilingUser,
      preferences: userPreferences,
      plan: 'free',
    };

    await dispatch(updateUser(appUser._id, userData));
    router.replace('/main/discover');
  };

  const validate = useCallback(
    async (field, newValue) => {
      let error = null;
      console.log('>>>>>>>>>>>>> validate', field, newValue);

      switch (field) {
        case 'rules':
        case 'startUsing':
        case 'location':
        case 'notifications':
          break;

        case 'name':
          if (newValue?.length < 3) {
            error = 'nameTooShort';
          }
          if (newValue?.length >= 25) {
            error = 'nameTooLong';
          }
          break;

        case 'birthday':
          if (!newValue) {
            error = 'dateEmpty';
          } else {
            let isUnder18 =
              new Date(newValue) >
              new Date(new Date().setFullYear(new Date().getFullYear() - 18));
            if (isUnder18) {
              error = 'only18plus';
            }
          }
          break;

        case 'gender':
        case 'relationship':
          if (!newValue) {
            error = 'selectOneOption';
          }
          break;

        case 'images':
          if (!newValue || newValue.length === 0) {
            error = 'atLeastOneImage';
          }
          break;

        case 'interests':
          if (!newValue || newValue.length < 5) {
            error = 'atLeast5Interests';
          }
          break;

        default:
          if (!newValue && !error) {
            error = 'cantBeEmpty';
          }
          break;
      }

      setIsValid(!error);
      if (error) {
        setErrorMessage(t(`validation.${error}`));
      } else {
        setErrorMessage(null);
      }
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
