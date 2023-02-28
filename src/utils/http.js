import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from 'i18next';
import axios from 'axios';
import config from '../config';

//para evitar mostrar varios alertas emcima de outros
let isAlertVisible = false;

export const httpRequest = async (url, data = null, method = 'GET') => {
  try {
    const response = await axios({
      method,
      url: `${config.apiUrl}/${url}`,
      data,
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
  headers = {},
) => {
  try {
    // console.log('>>>>>>>>>>>> authRequest', url, data, method);
    const jwtToken = await AsyncStorage.getItem('jwtToken');

    const options = {
      url: `${config.apiUrl}/${url}`,
      method,
      data,
      headers: { Authorization: `Bearer ${jwtToken}`, ...headers },
    };
    const response = await axios(options);
    return response;
  } catch (err) {
    showErrorMessage(err);
    throw new Error(err);
  }
};

const showErrorMessage = err => {
  if (!isAlertVisible) {
    Alert.alert(i18n.t('errorMessages.err_network'), err.message, [
      {
        text: 'OK',
        onPress: () => {
          isAlertVisible = false;
        },
      },
    ]);
    isAlertVisible = true;
  }
};
