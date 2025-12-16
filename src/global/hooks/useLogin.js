import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import { Login } from '../services/routes';
import { handleToast } from '../utils/toast';
const config = {
  headers: {
    'Content-Type': 'application/json',
  },
};
const useLogin = () => {
  const mutationFn = async (payload) => {
    try {
      const { data } = await axios.post('http://127.0.0.1:8000/api/login/', payload, {
        config,
      });
      localStorage.setItem('token', data?.access);
      localStorage.setItem('refresh_token', data?.refresh);
      localStorage.setItem('user', JSON.stringify(data?.user));
      return data;
    } catch (error) {
      handleToast(error?.message, 'error');
      return {
        error: true,
        message: error?.message,
      };
    }
  };
  const mutation = useMutation({
    mutationFn,
  });

  return mutation;
};

export default useLogin;
