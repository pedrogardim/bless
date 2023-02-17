import AsyncStorage from '@react-native-async-storage/async-storage';
import { navigate } from '../AppContent';

import axios from 'axios';
import config from '../config';

export const httpRequest = async (url, data = null, method = 'GET') => {
  try {
    const response = await axios({
      method,
      url: `${config.apiUrl}/${url}`,
      data,
    });
    return response;
  } catch (err) {
    throw new Error(err);
  }
};

export const authRequest = async (url, data = null, method = 'GET') => {
  try {
    const jwtToken = await AsyncStorage.getItem('jwtToken');
    // console.log('>>>>>>>>>>>>>>>>>>> Token: ', jwtToken);
    if (!jwtToken) navigate('Login', {});

    const options = {
      url: `${config.apiUrl}/${url}`,
      method,
      data,
      headers: { Authorization: `Bearer ${jwtToken}` },
    };
    const response = await axios(options);
    return response;
  } catch (err) {
    console.log('>>>>>>> err', err);
    throw new Error(err);
  }
};
