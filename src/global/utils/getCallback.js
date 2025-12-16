// src/utils/getCallback.js
import { handleToast } from './toast';
import CallAxios from '../services/axios';

export const getCallback = async ({ url, params }) => {
  try {
    const [err, data] = await CallAxios('GET', url, null, { params });

    return data;
  } catch (error) {
    handleToast(error.message || 'Something went wrong', 'error');
    return {
      error: true,
      message: '',
    };
  }
};
