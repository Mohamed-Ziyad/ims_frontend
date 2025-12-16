import { toast, Bounce } from 'react-toastify';
export const handleToast = (message, type) => {
  if (message === '') return;
  return toast(message, {
    position: 'bottom-right',
    autoClose: 4000,
    hideProgressBar: false,
    closeOnClick: false,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: 'light',
    type: type,
    transition: Bounce,
  });
};
