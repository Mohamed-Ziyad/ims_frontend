import { useMutation } from '@tanstack/react-query';
import patchCallback from '../utils/patchCallback';

const usePatch = () => {
  const mutation = useMutation({ mutationFn: patchCallback });
  return mutation;
};

export default usePatch;
