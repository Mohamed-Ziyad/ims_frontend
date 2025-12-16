// src/hooks/common/useGetData.js
import { useQuery } from '@tanstack/react-query';
import { getCallback } from '../utils/getCallback';

const useGetData = (query) => {
  const { tag, url, params } = query || {};

  return useQuery({
    queryKey: [tag, params], // key is array; include params if you like
    queryFn: () => getCallback({ url, params }), // pass url/params yourself
    enabled: false,
    refetchOnWindowFocus: false,
  });
};

export default useGetData;
