import React, { useEffect, useCallback } from 'react';
import { useRouter, Stack } from 'expo-router';
import { Alert } from 'react-native';
import { setProfilingUser } from 'store/profilingSlice';
import { setUser } from 'store/appUserSlice';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { ButtonIcon } from 'uikit';
import { logEvent } from 'utils/analyticsUtils';
import { theme } from '../../tailwind.config';
import { useCurrentUser } from 'modules/user/useCurrentUser';

const OnboardingStack = () => {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const appUser = useCurrentUser();
  const { colors } = theme.extend;

  const loadAppUserData = useCallback(() => {
    //add empty profile and filter to avoid crashing
    dispatch(
      setProfilingUser({
        ...appUser,
        profile: {
          ...appUser.profile,
          firstName: appUser.profile?.firstName || '',
          lastName: appUser.profile?.lastName || '',
          birthday: appUser.profile?.birthday || new Date().toJSON(),
          interests: appUser.profile?.interests || [],
          images: appUser.profile?.images || []
        },
        filter: {
          ...appUser.filter
        }
      })
    );
  }, [dispatch, appUser]);

  useEffect(() => {
    loadAppUserData();
  }, []);

  useEffect(() => {
    logEvent('profiling_started');
  }, []);

  const handleFirstScreenBack = () => {
    Alert.alert(
      t('profiling.backDialog.title'),
      t('profiling.backDialog.text'),
      [
        { text: t('ui.cancel') },
        {
          text: t('auth.logout'),
          onPress: () => {
            dispatch(setUser({}));
            router.replace('/login');
          }
        }
      ]
    );
  };

  const renderBackButton = props => {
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
      initialRouteName="terms"
      screenOptions={{
        title: null,
        headerBackTitleVisible: false,
        headerTintColor: '#FFFFFF',
        headerTransparent: true,
        headerStyle: { backgroundColor: colors.background },
        headerLeft: renderBackButton
      }}
    />
  );
};

export default OnboardingStack;
