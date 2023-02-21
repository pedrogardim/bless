import AsyncStorage from '@react-native-async-storage/async-storage';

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
    // console.log('>>>>>>>>>>>> authRequest', url, data, method);
    const jwtToken = await AsyncStorage.getItem('jwtToken');

    const options = {
      url: `${config.apiUrl}/${url}`,
      method,
      data,
      headers: { Authorization: `Bearer ${jwtToken}` },
    };
    const response = await axios(options);
    return response;
  } catch (err) {
    throw new Error(err);
  }
};
