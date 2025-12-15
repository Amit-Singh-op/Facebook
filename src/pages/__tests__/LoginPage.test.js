import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from '../../context/AuthContext';
import LoginPage from '../LoginPage';

const renderLoginPage = () => {
  return render(
    <Router>
      <AuthProvider>
        <LoginPage />
      </AuthProvider>
    </Router>
  );
};

describe('LoginPage', () => {
  it('should render login form', () => {
    renderLoginPage();

    expect(screen.getByText('facebook')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Email or mobile number')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Password')).toBeInTheDocument();
    expect(screen.getByText('Log In')).toBeInTheDocument();
  });

  it('should show error message for invalid credentials', async () => {
    renderLoginPage();

    const emailInput = screen.getByPlaceholderText('Email or mobile number');
    const passwordInput = screen.getByPlaceholderText('Password');
    const loginButton = screen.getByText('Log In');

    fireEvent.change(emailInput, { target: { value: 'invalid@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'wrongpassword' } });
    fireEvent.click(loginButton);

    await waitFor(() => {
      expect(screen.getByText('Invalid email or password')).toBeInTheDocument();
    });
  });

  it('should show loading state during login', async () => {
    renderLoginPage();

    const emailInput = screen.getByPlaceholderText('Email or mobile number');
    const passwordInput = screen.getByPlaceholderText('Password');
    const loginButton = screen.getByText('Log In');

    fireEvent.change(emailInput, { target: { value: 'john.doe@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.click(loginButton);

    expect(loginButton).toHaveTextContent('Logging in...');
    expect(loginButton).toBeDisabled();
  });

  it('should toggle password visibility', () => {
    renderLoginPage();

    const passwordInput = screen.getByPlaceholderText('Password');
    expect(passwordInput).toHaveAttribute('type', 'password');

    const toggleButtons = screen.getAllByRole('button', { name: /password visibility/i });
    fireEvent.click(toggleButtons[0]);

    expect(passwordInput).toHaveAttribute('type', 'text');
  });

  it('should disable login button when inputs are empty', () => {
    renderLoginPage();

    const loginButton = screen.getByText('Log In');
    expect(loginButton).toBeDisabled();
  });

  it('should render demo login buttons', () => {
    renderLoginPage();

    expect(screen.getByText('Demo (John Doe)')).toBeInTheDocument();
    expect(screen.getByText('Demo (Jane Smith)')).toBeInTheDocument();
  });

  it('should render forgot password link', () => {
    renderLoginPage();

    expect(screen.getByText('Forgotten password?')).toBeInTheDocument();
  });

  it('should render signup link', () => {
    renderLoginPage();

    expect(screen.getByText("Don't have an account?")).toBeInTheDocument();
    expect(screen.getByText('Create new account')).toBeInTheDocument();
  });
});
