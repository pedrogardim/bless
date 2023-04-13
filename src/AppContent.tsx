import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native';
import * as Linking from 'expo-linking';
import Constants from 'expo-constants';
import { useSelector } from 'react-redux';
import { getLocales } from 'expo-localization';
import moment from 'moment';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  NavigationContainer,
  createNavigationContainerRef,
} from '@react-navigation/native';
import useRoutes from './routes/useRoutes';
import { theme } from './ui/ThemeProvider';
import { NewMatchModal, PayWallModal } from '@components';

import { useDispatch } from 'react-redux';
import { setAppStatusVar } from '@store/appStatusSlice';

const { deepLinkingDomain } = Constants.expoConfig.extra;

export const navigationRef = createNavigationContainerRef();
export const Stack = createNativeStackNavigator();

const AppContent = () => {
  const dispatch = useDispatch();
  const { routes, screenOptions } = useRoutes();
  const [urlData, setUrlData] = useState();

  const {
    payWallModalOpen,
    newMatchModal: { open: newMatchModalOpen },
  } = useSelector((state: any) => state.appStatus);

  const linking = {
    prefixes: [Linking.createURL('/'), deepLinkingDomain],
    config: {
      screens: {},
    },
  };

  const parseAndSaveAffId = url => {
    const data = Linking.parse(url);
    setUrlData(data);

    if (data?.path?.includes('affiliate') && data?.queryParams?.id) {
      dispatch(
        setAppStatusVar({
          key: 'affiliateId',
          value: data?.queryParams?.id,
        }),
      );
    }
  };

  const handleDeepLink = (event: any) => {
    console.log('>>>>> handleDeepLink', event.url);
    parseAndSaveAffId(event.url);
  };

  useEffect(() => {
    moment.locale(getLocales()[0].languageCode);

    const getInitialURL = async () => {
      const initialURL = await Linking.getInitialURL();

      if (initialURL) {
        setUrlData(Linking.parse(initialURL));
        parseAndSaveAffId(initialURL);
      }
    };

    Linking.addEventListener('url', handleDeepLink);

    if (!urlData) {
      getInitialURL();
    }
    return () => {
      Linking.removeEventListener('url');
    };
  }, []);

  return (
    <>
      <SafeAreaView />
      <NavigationContainer theme={theme} ref={navigationRef} linking={linking}>
        <Stack.Navigator initialRouteName="Login" screenOptions={screenOptions}>
          {routes.map(route => (
            <Stack.Screen
              key={route.name}
              name={route.name}
              component={route.component}
              options={route.options}
            />
          ))}
        </Stack.Navigator>
      </NavigationContainer>

      {newMatchModalOpen && <NewMatchModal navigation={navigationRef} />}
      {payWallModalOpen && <PayWallModal />}
    </>
  );
};

export default AppContent;
