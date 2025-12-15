import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/auth.css';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { login, loading, error, isAuthenticated, clearError } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/feed');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    return () => clearError();
  }, [clearError]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login(email, password);
  };

  const handleDemoLogin = async (demoEmail, demoPassword) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setTimeout(() => {
      login(demoEmail, demoPassword);
    }, 0);
  };

  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        <div className="auth-card login-card">
          <div className="auth-header">
            <h1 className="auth-logo">facebook</h1>
            <p className="auth-tagline">Connect with friends and the world around you on Facebook.</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {error && <div className="auth-error">{error}</div>}

            <div className="form-group">
              <input
                type="email"
                placeholder="Email or mobile number"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                required
              />
            </div>

            <div className="form-group password-group">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                disabled={loading}
                aria-label="Toggle password visibility"
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-large"
              disabled={loading || !email || !password}
            >
              {loading ? 'Logging in...' : 'Log In'}
            </button>

            <Link to="/forgot-password" className="auth-link forgot-password-link">
              Forgotten password?
            </Link>
          </form>

          <div className="auth-divider">
            <span>or</span>
          </div>

          <div className="demo-logins">
            <p className="demo-title">Try demo account:</p>
            <button
              type="button"
              className="btn btn-demo"
              onClick={() => handleDemoLogin('john.doe@example.com', 'password123')}
              disabled={loading}
            >
              Demo (John Doe)
            </button>
            <button
              type="button"
              className="btn btn-demo"
              onClick={() => handleDemoLogin('jane.smith@example.com', 'secure456')}
              disabled={loading}
            >
              Demo (Jane Smith)
            </button>
          </div>

          <div className="auth-footer">
            <p>
              Don't have an account?{' '}
              <Link to="/signup" className="auth-link">
                Create new account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
