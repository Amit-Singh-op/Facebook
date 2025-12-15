import React, { createContext, useReducer, useCallback, useEffect } from 'react';
import { authReducer, initialAuthState, authActionTypes } from './authReducer';
import mockUsers from '../mocks/mockUsers.json';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialAuthState);

  // Restore session from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('auth_user');
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        dispatch({
          type: authActionTypes.RESTORE_SESSION,
          payload: user,
        });
      } catch (err) {
        localStorage.removeItem('auth_user');
      }
    }
  }, []);

  // Persist session to localStorage
  useEffect(() => {
    if (state.user) {
      localStorage.setItem('auth_user', JSON.stringify(state.user));
    } else {
      localStorage.removeItem('auth_user');
    }
  }, [state.user]);

  const login = useCallback(async (email, password) => {
    dispatch({ type: authActionTypes.LOGIN_START });
    
    // Simulate network delay
    return new Promise((resolve) => {
      setTimeout(() => {
        const user = mockUsers.find(
          (u) => u.email === email && u.password === password
        );

        if (user) {
          const { password: _, ...userWithoutPassword } = user;
          dispatch({
            type: authActionTypes.LOGIN_SUCCESS,
            payload: userWithoutPassword,
          });
          resolve({ success: true });
        } else {
          const error = 'Invalid email or password';
          dispatch({
            type: authActionTypes.LOGIN_ERROR,
            payload: error,
          });
          resolve({ success: false, error });
        }
      }, 800);
    });
  }, []);

  const signup = useCallback(async (firstName, lastName, email, password, confirmPassword) => {
    dispatch({ type: authActionTypes.SIGNUP_START });

    return new Promise((resolve) => {
      setTimeout(() => {
        // Validate
        if (password !== confirmPassword) {
          const error = 'Passwords do not match';
          dispatch({
            type: authActionTypes.SIGNUP_ERROR,
            payload: error,
          });
          resolve({ success: false, error });
          return;
        }

        if (password.length < 6) {
          const error = 'Password must be at least 6 characters';
          dispatch({
            type: authActionTypes.SIGNUP_ERROR,
            payload: error,
          });
          resolve({ success: false, error });
          return;
        }

        // Check if email already exists
        const existingUser = mockUsers.find((u) => u.email === email);
        if (existingUser) {
          const error = 'Email already registered';
          dispatch({
            type: authActionTypes.SIGNUP_ERROR,
            payload: error,
          });
          resolve({ success: false, error });
          return;
        }

        // Create new user (in a real app, this would be persisted)
        const newUser = {
          id: String(mockUsers.length + 1),
          email,
          firstName,
          lastName,
          avatar: `https://i.pravatar.cc/150?img=${mockUsers.length + 1}`,
          bio: '',
          joinedDate: new Date().toISOString().split('T')[0],
        };

        dispatch({
          type: authActionTypes.SIGNUP_SUCCESS,
          payload: newUser,
        });
        resolve({ success: true });
      }, 800);
    });
  }, []);

  const resetPassword = useCallback(async (email) => {
    dispatch({ type: authActionTypes.RESET_PASSWORD_START });

    return new Promise((resolve) => {
      setTimeout(() => {
        const user = mockUsers.find((u) => u.email === email);

        if (user) {
          dispatch({
            type: authActionTypes.RESET_PASSWORD_SUCCESS,
            payload: email,
          });
          resolve({ success: true });
        } else {
          const error = 'Email not found';
          dispatch({
            type: authActionTypes.RESET_PASSWORD_ERROR,
            payload: error,
          });
          resolve({ success: false, error });
        }
      }, 800);
    });
  }, []);

  const logout = useCallback(() => {
    dispatch({ type: authActionTypes.LOGOUT });
  }, []);

  const clearError = useCallback(() => {
    dispatch({ type: authActionTypes.CLEAR_ERROR });
  }, []);

  const value = {
    ...state,
    login,
    signup,
    resetPassword,
    logout,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
