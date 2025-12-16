import { useMutation } from '@tanstack/react-query';
import deleteCallback from '../utils/deleteCallback';

const useDelete = () => {
  const mutation = useMutation({ mutationFn: deleteCallback });
  return mutation;
};

export default useDelete;
