import { useMutation } from '@tanstack/react-query';
import updateCallback from '../utils/updateCallback';

const useUpdate = () => {
  const mutation = useMutation({ mutationFn: updateCallback });
  return mutation;
};

export default useUpdate;
