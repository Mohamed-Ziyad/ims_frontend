import React, { memo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './style.css';

const Splash = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    console.log('token:', token);

    // ✅ Always wait 1.5s, then decide where to go
    const timer = setTimeout(() => {
      if (token) {
        navigate('/dashboard', { replace: true });
      } else {
        navigate('/auth', { replace: true });
      }
    }, 1500);

    // ✅ Cleanup so timeout never stacks / reruns
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="container">
      <div className="spinner" />
      <p className="loading_font">Loading…</p>
    </div>
  );
};

export default memo(Splash);
