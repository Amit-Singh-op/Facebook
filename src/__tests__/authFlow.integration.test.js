import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import App from '../App';

// Mock localStorage for the entire test suite
const localStorageMock = (() => {
  let store = {};
  return {
    getItem: (key) => store[key] || null,
    setItem: (key, value) => {
      store[key] = value.toString();
    },
    removeItem: (key) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

describe('Authentication Flow Integration Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('Login Flow', () => {
    it('should complete full login flow and show authenticated header', async () => {
      render(
        <Router>
          <App />
        </Router>
      );

      // Should start on login page
      expect(screen.getByText('facebook')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Email or mobile number')).toBeInTheDocument();

      // User enters credentials
      const emailInput = screen.getByPlaceholderText('Email or mobile number');
      const passwordInput = screen.getByPlaceholderText('Password');
      const loginButton = screen.getByText('Log In');

      fireEvent.change(emailInput, { target: { value: 'john.doe@example.com' } });
      fireEvent.change(passwordInput, { target: { value: 'password123' } });

      // User clicks login
      fireEvent.click(loginButton);

      // Should show loading state
      expect(loginButton).toHaveTextContent('Logging in...');

      // Wait for authentication to complete
      await waitFor(
        () => {
          expect(screen.getByText('Welcome, John!')).toBeInTheDocument();
        },
        { timeout: 3000 }
      );

      // Header should show user info
      expect(screen.getByText('John')).toBeInTheDocument();

      // Session should be persisted
      const storedUser = localStorage.getItem('auth_user');
      expect(storedUser).not.toBeNull();
      const user = JSON.parse(storedUser);
      expect(user.email).toBe('john.doe@example.com');
      expect(user.firstName).toBe('John');
    });

    it('should show error message for invalid credentials', async () => {
      render(
        <Router>
          <App />
        </Router>
      );

      const emailInput = screen.getByPlaceholderText('Email or mobile number');
      const passwordInput = screen.getByPlaceholderText('Password');
      const loginButton = screen.getByText('Log In');

      fireEvent.change(emailInput, { target: { value: 'invalid@example.com' } });
      fireEvent.change(passwordInput, { target: { value: 'wrongpassword' } });
      fireEvent.click(loginButton);

      await waitFor(() => {
        expect(screen.getByText('Invalid email or password')).toBeInTheDocument();
      });

      // localStorage should not have user
      expect(localStorage.getItem('auth_user')).toBeNull();
    });

    it('should use demo account button for quick login', async () => {
      render(
        <Router>
          <App />
        </Router>
      );

      const demoButton = screen.getByText('Demo (John Doe)');
      fireEvent.click(demoButton);

      await waitFor(
        () => {
          expect(screen.getByText('Welcome, John!')).toBeInTheDocument();
        },
        { timeout: 3000 }
      );

      expect(localStorage.getItem('auth_user')).not.toBeNull();
    });
  });

  describe('Signup Flow', () => {
    it('should complete signup and auto-login', async () => {
      render(
        <Router>
          <App />
        </Router>
      );

      // Navigate to signup
      const signupLink = screen.getByText('Create new account');
      fireEvent.click(signupLink);

      // Should be on signup page
      expect(screen.getByPlaceholderText('First name')).toBeInTheDocument();

      // Fill in form
      const firstNameInput = screen.getByPlaceholderText('First name');
      const lastNameInput = screen.getByPlaceholderText('Last name');
      const emailInput = screen.getByPlaceholderText('Email');
      const passwordInputs = screen.getAllByPlaceholderText('Password');
      const signupButton = screen.getByText('Sign Up');

      fireEvent.change(firstNameInput, { target: { value: 'New' } });
      fireEvent.change(lastNameInput, { target: { value: 'User' } });
      fireEvent.change(emailInput, { target: { value: 'newuser@example.com' } });
      fireEvent.change(passwordInputs[0], { target: { value: 'password123' } });
      fireEvent.change(passwordInputs[1], { target: { value: 'password123' } });

      // Submit
      fireEvent.click(signupButton);

      // Wait for redirect to feed
      await waitFor(
        () => {
          expect(screen.getByText('Welcome, New!')).toBeInTheDocument();
        },
        { timeout: 3000 }
      );

      // Should be logged in with new user
      const storedUser = localStorage.getItem('auth_user');
      expect(storedUser).not.toBeNull();
      const user = JSON.parse(storedUser);
      expect(user.firstName).toBe('New');
      expect(user.lastName).toBe('User');
      expect(user.email).toBe('newuser@example.com');
    });

    it('should reject signup with existing email', async () => {
      render(
        <Router>
          <App />
        </Router>
      );

      const signupLink = screen.getByText('Create new account');
      fireEvent.click(signupLink);

      const firstNameInput = screen.getByPlaceholderText('First name');
      const lastNameInput = screen.getByPlaceholderText('Last name');
      const emailInput = screen.getByPlaceholderText('Email');
      const passwordInputs = screen.getAllByPlaceholderText('Password');
      const signupButton = screen.getByText('Sign Up');

      // Try to use existing email
      fireEvent.change(firstNameInput, { target: { value: 'John' } });
      fireEvent.change(lastNameInput, { target: { value: 'Duplicate' } });
      fireEvent.change(emailInput, { target: { value: 'john.doe@example.com' } });
      fireEvent.change(passwordInputs[0], { target: { value: 'password123' } });
      fireEvent.change(passwordInputs[1], { target: { value: 'password123' } });

      fireEvent.click(signupButton);

      await waitFor(() => {
        expect(screen.getByText('Email already registered')).toBeInTheDocument();
      });
    });
  });

  describe('Logout Flow', () => {
    it('should logout and return to login page', async () => {
      render(
        <Router>
          <App />
        </Router>
      );

      // Login first
      const demoButton = screen.getByText('Demo (John Doe)');
      fireEvent.click(demoButton);

      await waitFor(
        () => {
          expect(screen.getByText('Welcome, John!')).toBeInTheDocument();
        },
        { timeout: 3000 }
      );

      // Open dropdown and logout
      const avatarButton = screen.getByRole('button', { name: /user menu/i });
      fireEvent.click(avatarButton);

      const logoutButton = screen.getByText('🚪 Log Out');
      fireEvent.click(logoutButton);

      // Should return to login page
      await waitFor(
        () => {
          expect(screen.getByPlaceholderText('Email or mobile number')).toBeInTheDocument();
        },
        { timeout: 1000 }
      );

      // localStorage should be cleared
      expect(localStorage.getItem('auth_user')).toBeNull();
    });
  });

  describe('Session Persistence', () => {
    it('should restore session from localStorage on mount', async () => {
      // Simulate stored session
      const user = {
        id: '1',
        email: 'john.doe@example.com',
        firstName: 'John',
        lastName: 'Doe',
        avatar: 'https://i.pravatar.cc/150?img=1',
        bio: 'Software engineer',
        joinedDate: '2020-01-15',
      };
      localStorage.setItem('auth_user', JSON.stringify(user));

      // Render app
      render(
        <Router>
          <App />
        </Router>
      );

      // Should automatically show feed (authenticated)
      await waitFor(
        () => {
          expect(screen.getByText('Welcome, John!')).toBeInTheDocument();
        },
        { timeout: 1000 }
      );

      // Header should show user
      expect(screen.getByText('John')).toBeInTheDocument();
    });
  });

  describe('Protected Routes', () => {
    it('should redirect to login when accessing feed without auth', () => {
      localStorage.clear();

      render(
        <Router initialEntries={['/feed']}>
          <App />
        </Router>
      );

      // Should redirect to login
      expect(screen.getByPlaceholderText('Email or mobile number')).toBeInTheDocument();
      expect(screen.queryByText('Welcome, ')).not.toBeInTheDocument();
    });

    it('should allow access to feed when authenticated', async () => {
      const user = {
        id: '2',
        email: 'jane.smith@example.com',
        firstName: 'Jane',
        lastName: 'Smith',
        avatar: 'https://i.pravatar.cc/150?img=2',
        bio: 'Designer',
        joinedDate: '2021-03-22',
      };
      localStorage.setItem('auth_user', JSON.stringify(user));

      render(
        <Router initialEntries={['/feed']}>
          <App />
        </Router>
      );

      await waitFor(
        () => {
          expect(screen.getByText('Welcome, Jane!')).toBeInTheDocument();
        },
        { timeout: 1000 }
      );
    });
  });

  describe('Password Reset Flow', () => {
    it('should show success message for valid email', async () => {
      render(
        <Router>
          <App />
        </Router>
      );

      // Navigate to forgot password
      const forgotLink = screen.getByText('Forgotten password?');
      fireEvent.click(forgotLink);

      // Should show reset form
      expect(screen.getByPlaceholderText('Email or mobile number')).toBeInTheDocument();

      // Enter valid email
      const emailInput = screen.getByPlaceholderText('Email or mobile number');
      const searchButton = screen.getByText('Search');

      fireEvent.change(emailInput, { target: { value: 'john.doe@example.com' } });
      fireEvent.click(searchButton);

      // Should show success
      await waitFor(() => {
        expect(screen.getByText('Check Your Email')).toBeInTheDocument();
      });
    });

    it('should show error for non-existent email', async () => {
      render(
        <Router>
          <App />
        </Router>
      );

      const forgotLink = screen.getByText('Forgotten password?');
      fireEvent.click(forgotLink);

      const emailInput = screen.getByPlaceholderText('Email or mobile number');
      const searchButton = screen.getByText('Search');

      fireEvent.change(emailInput, { target: { value: 'nonexistent@example.com' } });
      fireEvent.click(searchButton);

      await waitFor(() => {
        expect(screen.getByText('Email not found')).toBeInTheDocument();
      });
    });
  });
});
