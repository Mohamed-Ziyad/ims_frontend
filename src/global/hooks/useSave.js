import { useMutation } from '@tanstack/react-query';
import saveCallback from '../utils/saveCallback';

const useSave = () => {
  const mutation = useMutation({ mutationFn: saveCallback });
  return mutation;
};

export default useSave;
