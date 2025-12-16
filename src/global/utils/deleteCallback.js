import CallAxios from '../services/axios';
import { handleToast } from './toast';

const deleteCallback = async (data) => {
  try {
    const status = await CallAxios('DELETE', data?.url, data?.payload);
    if (status) {
      handleToast('Record Deleted!', 'info');
    }
  } catch (error) {
    handleToast(error?.message, 'error');
    return {
      error: true,
      message: error?.message,
    };
  }
};
export default deleteCallback;
