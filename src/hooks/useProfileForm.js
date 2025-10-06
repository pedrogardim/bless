import { useState, useEffect, useRef } from "react";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { useCurrentUserProfile } from "./useAuth";
import { useProfiling } from "./useProfiling";
import checkValidation from "utils/checkValidation";
import { deepEqual } from "utils/deepEqual";
import { useAppUserSelector } from "./useAppUser";

const useProfileForm = () => {
  const { t } = useTranslation();
  const router = useRouter();

  const { appUser } = useAppUserSelector();
  const { profilingUser, setProfilingUserKey, setProfilingUser } = useProfiling();
  const [errors, setErrors] = useState({});
  const isModified = useRef(false);
  const { updateProfile } = useCurrentUserProfile();

  const onSave = async () => {
    // TODO: THIS IS NOT SAFE
    await updateProfile({ ...profilingUser });
    isModified.current = false;
    router.back();
  };

  const onChange = (key, value) => {
    setProfilingUserKey(key, value);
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
    if (appUser) {
      setProfilingUser(appUser);
    }
  }, [appUser, setProfilingUser]);

  return {
    user: profilingUser,
    errors,
    isModified,
    onChange,
    onSave,
  };
};

export default useProfileForm;
