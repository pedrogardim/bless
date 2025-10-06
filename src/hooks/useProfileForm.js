import { useState, useEffect, useRef } from "react";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { useSelector, useDispatch } from "react-redux";
import { useCurrentUserProfile } from "./useAuth";
import { setProfilingUserKey, setProfilingUser } from "store/profilingSlice";
import checkValidation from "utils/checkValidation";
import { deepEqual } from "utils/deepEqual";
import useRewards from "hooks/useRewards";
import { useAppUserSelector } from "./useAppUser";

const useProfileForm = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const router = useRouter();

  const { appUser } = useAppUserSelector();
  const { profilingUser } = useSelector((state) => state.profilingUser);
  const [errors, setErrors] = useState({});
  const isModified = useRef(false);
  const { checkRewards } = useRewards();
  const { updateProfile } = useCurrentUserProfile();

  const onSave = async () => {
    const updatedRewardsAndEnergy = checkRewards(profilingUser);
    // TODO: THIS IS NOT SAFE
    await updateProfile({ ...profilingUser, ...updatedRewardsAndEnergy });
    isModified.current = false;
    router.back();
  };

  const onChange = (key, value) => {
    dispatch(setProfilingUserKey({ key, value }));
    isModified.current = true;
    let error = checkValidation(key, value);
    setErrors((prev) => {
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
    onSave,
  };
};

export default useProfileForm;
