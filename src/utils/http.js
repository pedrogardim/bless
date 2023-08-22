import { Alert } from 'react-native';
import Constants from 'expo-constants';
import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from 'i18next';
import axios from 'axios';

const { apiUrl } = Constants.expoConfig.extra;

//para evitar mostrar varios alertas emcima de outros
let isAlertVisible = false;

export const httpRequest = async (url, data = null, method = 'GET') => {
  // console.log('>>>>>>>>>>>> httpRequest', `${apiUrl}/${url}`, data, method);

  try {
    const response = await axios({
      method,
      url: `${apiUrl}/${url}`,
      data
    });
    return response;
  } catch (err) {
    showErrorMessage(err);
    throw new Error(err);
  }
};

export const authRequest = async (
  url,
  data = null,
  method = 'GET',
  headers = {}
) => {
  try {
    // console.log('>>>>>>>>>>>> authRequest', url, data, method);
    const jwtToken = await AsyncStorage.getItem('jwtToken');

    const options = {
      url: `${apiUrl}/${url}`,
      method,
      data,
      headers: { Authorization: `Bearer ${jwtToken}`, ...headers }
    };
    const response = await axios(options);
    return response;
  } catch (err) {
    if (err.response?.status !== 401) showErrorMessage(err);
    throw err;
  }
};

const showErrorMessage = err => {
  if (!isAlertVisible) {
    Alert.alert(i18n.t('ui.err_network'), err.message, [
      {
        text: 'OK',
        onPress: () => {
          isAlertVisible = false;
        }
      }
    ]);
    isAlertVisible = true;
  }
};

export const baseQuery = fetchBaseQuery({ baseUrl: apiUrl });

export const authBaseQuery = fetchBaseQuery({
  baseUrl: apiUrl,
  prepareHeaders: async headers => {
    const jwtToken = await AsyncStorage.getItem('jwtToken');
    if (jwtToken) {
      headers.set('Authorization', `Bearer ${jwtToken}`);
    }
    return headers;
  }
});
