import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from '../../context/AuthContext';
import SignupPage from '../SignupPage';

const renderSignupPage = () => {
  return render(
    <Router>
      <AuthProvider>
        <SignupPage />
      </AuthProvider>
    </Router>
  );
};

describe('SignupPage', () => {
  it('should render signup form', () => {
    renderSignupPage();

    expect(screen.getByText('facebook')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('First name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Last name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Email')).toBeInTheDocument();
    expect(screen.getAllByPlaceholderText('Password')).toHaveLength(2);
    expect(screen.getByText('Sign Up')).toBeInTheDocument();
  });

  it('should disable signup button when inputs are empty', () => {
    renderSignupPage();

    const signupButton = screen.getByText('Sign Up');
    expect(signupButton).toBeDisabled();
  });

  it('should show error when passwords do not match', async () => {
    renderSignupPage();

    const firstNameInput = screen.getByPlaceholderText('First name');
    const lastNameInput = screen.getByPlaceholderText('Last name');
    const emailInput = screen.getByPlaceholderText('Email');
    const passwordInputs = screen.getAllByPlaceholderText('Password');
    const signupButton = screen.getByText('Sign Up');

    fireEvent.change(firstNameInput, { target: { value: 'Test' } });
    fireEvent.change(lastNameInput, { target: { value: 'User' } });
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInputs[0], { target: { value: 'password123' } });
    fireEvent.change(passwordInputs[1], { target: { value: 'different' } });
    fireEvent.click(signupButton);

    await waitFor(() => {
      expect(screen.getByText('Passwords do not match')).toBeInTheDocument();
    });
  });

  it('should show error when password is too short', async () => {
    renderSignupPage();

    const firstNameInput = screen.getByPlaceholderText('First name');
    const lastNameInput = screen.getByPlaceholderText('Last name');
    const emailInput = screen.getByPlaceholderText('Email');
    const passwordInputs = screen.getAllByPlaceholderText('Password');
    const signupButton = screen.getByText('Sign Up');

    fireEvent.change(firstNameInput, { target: { value: 'Test' } });
    fireEvent.change(lastNameInput, { target: { value: 'User' } });
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInputs[0], { target: { value: 'pass' } });
    fireEvent.change(passwordInputs[1], { target: { value: 'pass' } });
    fireEvent.click(signupButton);

    await waitFor(() => {
      expect(screen.getByText('Password must be at least 6 characters')).toBeInTheDocument();
    });
  });

  it('should show error when email already exists', async () => {
    renderSignupPage();

    const firstNameInput = screen.getByPlaceholderText('First name');
    const lastNameInput = screen.getByPlaceholderText('Last name');
    const emailInput = screen.getByPlaceholderText('Email');
    const passwordInputs = screen.getAllByPlaceholderText('Password');
    const signupButton = screen.getByText('Sign Up');

    fireEvent.change(firstNameInput, { target: { value: 'Test' } });
    fireEvent.change(lastNameInput, { target: { value: 'User' } });
    fireEvent.change(emailInput, { target: { value: 'john.doe@example.com' } });
    fireEvent.change(passwordInputs[0], { target: { value: 'password123' } });
    fireEvent.change(passwordInputs[1], { target: { value: 'password123' } });
    fireEvent.click(signupButton);

    await waitFor(() => {
      expect(screen.getByText('Email already registered')).toBeInTheDocument();
    });
  });

  it('should toggle password visibility', () => {
    renderSignupPage();

    const passwordInputs = screen.getAllByPlaceholderText('Password');
    expect(passwordInputs[0]).toHaveAttribute('type', 'password');
    expect(passwordInputs[1]).toHaveAttribute('type', 'password');

    const toggleButtons = screen.getAllByRole('button', { name: /password visibility/i });
    fireEvent.click(toggleButtons[0]);

    expect(passwordInputs[0]).toHaveAttribute('type', 'text');
  });

  it('should render login link', () => {
    renderSignupPage();

    expect(screen.getByText('Already have an account?')).toBeInTheDocument();
    expect(screen.getByText('Log in')).toBeInTheDocument();
  });

  it('should show loading state during signup', async () => {
    renderSignupPage();

    const firstNameInput = screen.getByPlaceholderText('First name');
    const lastNameInput = screen.getByPlaceholderText('Last name');
    const emailInput = screen.getByPlaceholderText('Email');
    const passwordInputs = screen.getAllByPlaceholderText('Password');
    const signupButton = screen.getByText('Sign Up');

    fireEvent.change(firstNameInput, { target: { value: 'Test' } });
    fireEvent.change(lastNameInput, { target: { value: 'User' } });
    fireEvent.change(emailInput, { target: { value: 'newuser@example.com' } });
    fireEvent.change(passwordInputs[0], { target: { value: 'password123' } });
    fireEvent.change(passwordInputs[1], { target: { value: 'password123' } });
    fireEvent.click(signupButton);

    expect(signupButton).toHaveTextContent('Creating account...');
    expect(signupButton).toBeDisabled();
  });
});
