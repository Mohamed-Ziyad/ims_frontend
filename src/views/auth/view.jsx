import './style.css';
import { GoEyeClosed, GoEye } from 'react-icons/go';
import useBind from './useBind';

const Auth = () => {
  const { isOpen, onToggle, onSave, onForm } = useBind();

  return (
    <div className="ims-login-page">
      <div className="ims-logo-text">IMS</div>

      <div className="ims-card">
        <h2 className="ims-welcome">Welcome to the IMS admin dashboard</h2>

        <form className="ims-form">
          {/* Username */}
          <div className="ims-field">
            <input
              id="username"
              type="text"
              className="ims-input"
              placeholder="Username"
              onChange={(e) => onForm('username', e)}
            />
          </div>

          <div className="ims-field ims-password-field">
            <input
              id="password"
              type={isOpen ? 'text' : 'password'}
              className=" ims-input-password "
              placeholder="Password"
              onChange={(e) => onForm('password', e)}
            />
            <button
              type="button"
              onClick={onToggle}
              className="ims-toggle-btn"
              aria-label={isOpen ? 'Hide password' : 'Show password'}
            >
              {isOpen ? <GoEye /> : <GoEyeClosed />}
            </button>
          </div>

          <button onClick={onSave} className="ims-button">
            Log in
          </button>
        </form>
      </div>
    </div>
  );
};

export default Auth;
