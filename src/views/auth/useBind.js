import React, { useCallback, useState } from 'react';
import useLogin from '../../global/hooks/useLogin';
import { useNavigate } from 'react-router-dom';

const useBind = () => {
  const navigate = useNavigate();
  const { mutate: login, isPending } = useLogin();
  const [isOpen, setOpen] = useState(false);
  const [form, setForm] = useState({
    username: '',
    password: '',
  });
  const onToggle = useCallback(() => {
    setOpen((prev) => !prev);
  }, []);
  const onForm = useCallback((field, e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
  }, []);
  const onSave = useCallback(
    (e) => {
      e.preventDefault();
      login(
        {
          username: form?.username,
          password: form?.password,
        },
        {
          onSuccess: (data) => {
            if (!data?.error) {
              navigate('/dashboard', { replace: true });
            }
          },
        }
      );
    },
    [login, form]
  );
  return {
    isOpen,
    onToggle,
    onSave,
    onForm,
  };
};

export default useBind;
