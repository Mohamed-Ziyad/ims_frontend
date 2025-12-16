import CallAxios from '../services/axios';
import { handleToast } from './toast';

const saveCallback = async (data) => {
  try {
    const status = await CallAxios('POST', data?.url, data?.payload, {});
    if (status) {
      handleToast('Record Created!', 'success');
    }
  } catch (error) {
    handleToast(error?.message, 'error');
    return {
      error: true,
      message: error?.message,
    };
  }
};
export default saveCallback;
