import CallAxios from '../services/axios';
import { handleToast } from './toast';

const patchCallback = async (data) => {
  try {
    const status = await CallAxios('PATCH', data?.url, data?.payload, {});
    if (status) {
      handleToast('Record Updated!', 'success');
    }
  } catch (error) {
    handleToast(error?.message, 'error');
    return {
      error: true,
      message: error?.message,
    };
  }
};
export default patchCallback;
