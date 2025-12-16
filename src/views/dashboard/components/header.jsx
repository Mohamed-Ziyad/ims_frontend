import React, { memo } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../../../assets/logo.svg';
import { FiUser, FiLogOut } from 'react-icons/fi';
import { useUserStore } from '../store/useUserStore';

const Header = ({ menuOpen, toggleMenu, handleProfile, handleLogout }) => {
  const { user } = useUserStore();
  const navigate = useNavigate();

  const handleGoDashboard = () => {
    navigate('/dashboard');
  };

  return (
    <header className="ims-header">
      <div className="ims-header-left" onClick={handleGoDashboard} style={{ cursor: 'pointer' }}>
        <img src={logo} alt="IMS logo" className="ims-header-logo" />
        <span className="ims-header-title">Consulting</span>
      </div>

      <div className="ims-avatar-wrapper" onClick={(e) => e.stopPropagation()}>
        <button
          className="ims-avatar-btn"
          type="button"
          onClick={toggleMenu}
          aria-label="User menu"
        >
          {user?.avatar_url ? (
            <img
              src={user.avatar_url}
              alt={user?.full_name || 'User avatar'}
              className="ims-avatar-img"
            />
          ) : (
            <FiUser className="ims-avatar-icon" />
          )}
        </button>

        {menuOpen && (
          <div className="ims-avatar-menu">
            <button type="button" className="ims-avatar-menu-item" onClick={handleProfile}>
              <FiUser className="ims-avatar-menu-icon" />
              <span>Profile</span>
            </button>
            <button
              type="button"
              className="ims-avatar-menu-item ims-avatar-menu-item-danger"
              onClick={handleLogout}
            >
              <FiLogOut className="ims-avatar-menu-icon" />
              <span>Logout</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default memo(Header);
