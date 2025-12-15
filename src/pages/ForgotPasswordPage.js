import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/auth.css';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { resetPassword, loading, error, clearError } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    return () => clearError();
  }, [clearError]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await resetPassword(email);
    if (result.success) {
      setSubmitted(true);
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    }
  };

  if (submitted) {
    return (
      <div className="auth-container">
        <div className="auth-wrapper">
          <div className="auth-card reset-card">
            <div className="reset-success">
              <div className="success-icon">✓</div>
              <h2>Check Your Email</h2>
              <p>
                We've sent password reset instructions to <strong>{email}</strong>
              </p>
              <p className="reset-subtitle">
                Follow the link in the email to reset your password. If you don't see it, check
                your spam folder.
              </p>
              <p className="reset-redirect">Redirecting to login in 3 seconds...</p>
              <Link to="/login" className="btn btn-secondary">
                Back to Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        <div className="auth-card reset-card">
          <div className="auth-header reset-header">
            <button
              type="button"
              className="back-button"
              onClick={() => navigate('/login')}
              aria-label="Go back"
            >
              ← Back
            </button>
            <h2>Find Your Account</h2>
          </div>

          <p className="reset-instruction">
            Enter the email associated with your Facebook account to search for your account.
          </p>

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

            <button
              type="submit"
              className="btn btn-primary btn-large"
              disabled={loading || !email}
            >
              {loading ? 'Searching...' : 'Search'}
            </button>

            <button
              type="button"
              className="btn btn-secondary btn-large"
              onClick={() => navigate('/login')}
              disabled={loading}
            >
              Cancel
            </button>
          </form>

          <div className="reset-footer">
            <p>Don't have an account?</p>
            <Link to="/signup" className="auth-link">
              Create new account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
