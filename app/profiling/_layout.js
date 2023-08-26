import React, { useEffect, useCallback } from 'react';
import { useRouter, Stack, usePathname } from 'expo-router';
import { Alert } from 'react-native';
import { setProfilingUser } from 'store/profilingSlice';
import { setUser } from 'store/appUserSlice';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { ButtonIcon } from 'uikit';
import * as Analytics from 'expo-firebase-analytics';

const OnboardingStack = ({ navigation }) => {
  const router = useRouter();
  const { t } = useTranslation();

  const dispatch = useDispatch();
  const { appUser } = useSelector(state => state.appUser);
  const currentPath = usePathname();

  //TODO: deletar depois de pronto
  // setup inicial de appUser sem ter que logar

  // para testar em Android, remover comentarios, pis Android não esta logando com Google

  // if (!appUser.name) {
  //   appUser.name = '';
  // }

  // if (!appUser.lastname) {
  //   appUser.lastname = '';
  // }
  // if (!appUser.profile) {
  //   appUser.profile = { images: [] };
  // }
  // if (!appUser.preferences) {
  //   appUser.preferences = {};
  // }

  ///// -----

  const loadAppUserData = useCallback(() => {
    //add empty profile and filter to avoid crashing
    dispatch(
      setProfilingUser({
        ...appUser,
        profile: {
          birthday: new Date().toJSON(),
          interests: [],
          images: []
        },
        filter: {}
      })
    );
  }, [dispatch, appUser]);

  useEffect(() => {
    loadAppUserData();
  }, [loadAppUserData]);

  useEffect(() => {
    Analytics.logEvent('profiling_started');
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
        headerLeft: renderBackButton
      }}
    />
  );
};

export default OnboardingStack;
