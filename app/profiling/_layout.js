import React, { useEffect, useCallback } from "react";
import { useRouter, Stack } from "expo-router";
import { Alert } from "react-native";
import { setProfilingUser } from "store/profilingSlice";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { ButtonIcon } from "uikit";
import { logEvent } from "utils/analyticsUtils";
import { theme } from "../../tailwind.config";
import { useAppUserSelector } from "hooks/useAppUser";
import { useAuthStore } from "store/authStore";

const OnboardingStack = () => {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { appUser } = useAppUserSelector();
  const { logoutUser } = useAuthStore();
  const { colors } = theme.extend;

  const loadAppUserData = useCallback(() => {
    if (!appUser) return;

    //add empty profile and filter to avoid crashing
    dispatch(
      setProfilingUser({
        ...appUser,
        profile: {
          firstName: appUser.first_name || "",
          lastName: appUser.last_name || "",
          birthday: appUser.birthday || new Date().toJSON(),
          gender: appUser.gender || "",
          interests: appUser.interests || [],
          images: appUser.images || [],
        },
        filter: {
          distance: appUser.filter_distance || 50,
          ageRange: appUser.filter_age_range || null,
          relationship: appUser.filter_relationship || null,
          showGender: appUser.filter_show_gender || null,
          children: appUser.filter_children || null,
          sortMode: appUser.filter_sort_mode || null,
        },
      })
    );
  }, [dispatch, appUser]);

  useEffect(() => {
    loadAppUserData();
  }, []);

  useEffect(() => {
    logEvent("profiling_started");
  }, []);

  const handleFirstScreenBack = () => {
    Alert.alert(t("profiling.backDialog.title"), t("profiling.backDialog.text"), [
      { text: t("ui.cancel") },
      {
        text: t("auth.logout"),
        onPress: () => {
          logoutUser();
          router.replace("/login");
        },
      },
    ]);
  };

  const renderBackButton = (props) => {
    const handleOnPress = () => {
      if (!props.canGoBack) {
        handleFirstScreenBack();
      } else {
        router.back();
      }
    };
    return <ButtonIcon icon="chevron-left" onPress={() => handleOnPress()} />;
  };

  return (
    <Stack
      initialRouteName="birthday"
      screenOptions={{
        title: null,
        headerBackTitleVisible: false,
        headerTintColor: "#FFFFFF",
        headerTransparent: true,
        headerStyle: { backgroundColor: colors.background },
        headerLeft: renderBackButton,
      }}
    >
      <Stack.Screen name="birthday" />
      <Stack.Screen name="gender" />
    </Stack>
  );
};

export default OnboardingStack;
