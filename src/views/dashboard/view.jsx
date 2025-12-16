// src/views/layout/ProtectedLayout.jsx
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Header from '../dashboard/components/header';
import Breadcrumb from '../dashboard/components/breadcrumb';
import { DASHBOARD } from '../dashboard/constants/dashboard-ui';
import Card from '../dashboard/components/card';
import './style.css';
import { useUserStore } from './store/useUserStore';

const Dashboard = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [card, setCard] = useState('Dashboard');
  const { user, setUser, clearUser } = useUserStore();

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (user === null) {
      const currentUser = JSON.parse(localStorage.getItem('user'));
      if (currentUser) {
        setUser(currentUser);
      }
    }
  }, []);

  // If you want card selection based on URL:
  useEffect(() => {
    // e.g. /dashboard/users → "Accounts" or "Dashboard" etc.
    const dashRoot = DASHBOARD[0]; // the main "Dashboard" section
    if (location.pathname === '/dashboard' || location.pathname === '/dashboard/') {
      setCard('Dashboard');
    } else {
      // Optional: update card based on path
      const match = dashRoot.cards.find((c) => c.path === location.pathname);
      if (match) setCard(match.title);
    }
  }, [location.pathname]);

  const toggleMenu = useCallback((e) => {
    e.stopPropagation();
    setMenuOpen((prev) => !prev);
  }, []);

  const handleProfile = (e) => {
    e.stopPropagation();
    setMenuOpen(false);
    console.log('Go to profile');
  };

  const handleLogout = (e) => {
    e.stopPropagation();
    setMenuOpen(false);
    localStorage.removeItem('token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user');
    clearUser();
    navigate('/auth');
  };

  const handleRootClick = () => {
    if (menuOpen) setMenuOpen(false);
  };

  const onSelectCard = useCallback(
    (section) => {
      navigate(section?.path); // e.g. /app/users
      setCard(section?.title);
    },
    [navigate]
  );

  const currentItem = useMemo(
    () => DASHBOARD.find((i) => i.title === card) ?? DASHBOARD[0],
    [card]
  );

  const isDashboardHome = location.pathname === '/dashboard' || location.pathname === '/dashboard/';

  return (
    <div className="ims-dashboard" onClick={handleRootClick}>
      <Header
        menuOpen={menuOpen}
        toggleMenu={toggleMenu}
        handleProfile={handleProfile}
        handleLogout={handleLogout}
      />

      <Breadcrumb strip={currentItem} />

      <main className="ims-dashboard-content">
        {isDashboardHome ? (
          <div className="ims-card-grid">
            {currentItem?.cards?.map((section, i) => (
              <Card key={i} onPress={() => onSelectCard(section)} section={section} />
            ))}
          </div>
        ) : (
          <Outlet />
        )}
      </main>
    </div>
  );
};

export default Dashboard;
