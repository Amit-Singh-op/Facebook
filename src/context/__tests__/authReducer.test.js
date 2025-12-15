import { authReducer, authActionTypes, initialAuthState } from '../authReducer';

describe('authReducer', () => {
  it('should return the initial state', () => {
    const action = { type: 'UNKNOWN' };
    const state = authReducer(initialAuthState, action);
    expect(state).toEqual(initialAuthState);
  });

  describe('LOGIN_START', () => {
    it('should set loading to true and clear error', () => {
      const state = {
        ...initialAuthState,
        error: 'Previous error',
      };
      const action = { type: authActionTypes.LOGIN_START };
      const newState = authReducer(state, action);

      expect(newState.loading).toBe(true);
      expect(newState.error).toBe(null);
      expect(newState.isAuthenticated).toBe(false);
    });
  });

  describe('LOGIN_SUCCESS', () => {
    it('should set user, authenticate, and clear loading', () => {
      const user = { id: '1', email: 'test@example.com', firstName: 'Test' };
      const action = {
        type: authActionTypes.LOGIN_SUCCESS,
        payload: user,
      };
      const newState = authReducer(initialAuthState, action);

      expect(newState.user).toEqual(user);
      expect(newState.isAuthenticated).toBe(true);
      expect(newState.loading).toBe(false);
      expect(newState.error).toBe(null);
    });
  });

  describe('LOGIN_ERROR', () => {
    it('should set error and clear loading', () => {
      const error = 'Invalid credentials';
      const action = {
        type: authActionTypes.LOGIN_ERROR,
        payload: error,
      };
      const newState = authReducer(initialAuthState, action);

      expect(newState.error).toBe(error);
      expect(newState.loading).toBe(false);
      expect(newState.isAuthenticated).toBe(false);
      expect(newState.user).toBe(null);
    });
  });

  describe('LOGOUT', () => {
    it('should clear user and set isAuthenticated to false', () => {
      const user = { id: '1', email: 'test@example.com', firstName: 'Test' };
      const state = {
        ...initialAuthState,
        user,
        isAuthenticated: true,
      };
      const action = { type: authActionTypes.LOGOUT };
      const newState = authReducer(state, action);

      expect(newState.user).toBe(null);
      expect(newState.isAuthenticated).toBe(false);
      expect(newState.error).toBe(null);
    });
  });

  describe('SIGNUP_START', () => {
    it('should set loading to true and clear error', () => {
      const state = {
        ...initialAuthState,
        error: 'Previous error',
      };
      const action = { type: authActionTypes.SIGNUP_START };
      const newState = authReducer(state, action);

      expect(newState.loading).toBe(true);
      expect(newState.error).toBe(null);
    });
  });

  describe('SIGNUP_SUCCESS', () => {
    it('should set user, authenticate, and clear loading', () => {
      const user = { id: '2', email: 'newuser@example.com', firstName: 'New' };
      const action = {
        type: authActionTypes.SIGNUP_SUCCESS,
        payload: user,
      };
      const newState = authReducer(initialAuthState, action);

      expect(newState.user).toEqual(user);
      expect(newState.isAuthenticated).toBe(true);
      expect(newState.loading).toBe(false);
      expect(newState.error).toBe(null);
    });
  });

  describe('SIGNUP_ERROR', () => {
    it('should set error and clear loading', () => {
      const error = 'Email already exists';
      const action = {
        type: authActionTypes.SIGNUP_ERROR,
        payload: error,
      };
      const newState = authReducer(initialAuthState, action);

      expect(newState.error).toBe(error);
      expect(newState.loading).toBe(false);
      expect(newState.isAuthenticated).toBe(false);
    });
  });

  describe('RESET_PASSWORD_START', () => {
    it('should set loading to true and clear error', () => {
      const action = { type: authActionTypes.RESET_PASSWORD_START };
      const newState = authReducer(initialAuthState, action);

      expect(newState.loading).toBe(true);
      expect(newState.error).toBe(null);
    });
  });

  describe('RESET_PASSWORD_SUCCESS', () => {
    it('should set resetPasswordEmail and clear loading', () => {
      const email = 'test@example.com';
      const action = {
        type: authActionTypes.RESET_PASSWORD_SUCCESS,
        payload: email,
      };
      const newState = authReducer(initialAuthState, action);

      expect(newState.resetPasswordEmail).toBe(email);
      expect(newState.loading).toBe(false);
      expect(newState.error).toBe(null);
    });
  });

  describe('RESET_PASSWORD_ERROR', () => {
    it('should set error and clear loading', () => {
      const error = 'Email not found';
      const action = {
        type: authActionTypes.RESET_PASSWORD_ERROR,
        payload: error,
      };
      const newState = authReducer(initialAuthState, action);

      expect(newState.error).toBe(error);
      expect(newState.loading).toBe(false);
    });
  });

  describe('RESTORE_SESSION', () => {
    it('should restore user and set isAuthenticated to true', () => {
      const user = { id: '1', email: 'test@example.com', firstName: 'Test' };
      const action = {
        type: authActionTypes.RESTORE_SESSION,
        payload: user,
      };
      const newState = authReducer(initialAuthState, action);

      expect(newState.user).toEqual(user);
      expect(newState.isAuthenticated).toBe(true);
    });

    it('should set isAuthenticated to false when payload is null', () => {
      const action = {
        type: authActionTypes.RESTORE_SESSION,
        payload: null,
      };
      const newState = authReducer(initialAuthState, action);

      expect(newState.user).toBe(null);
      expect(newState.isAuthenticated).toBe(false);
    });
  });

  describe('CLEAR_ERROR', () => {
    it('should clear the error message', () => {
      const state = {
        ...initialAuthState,
        error: 'Some error',
      };
      const action = { type: authActionTypes.CLEAR_ERROR };
      const newState = authReducer(state, action);

      expect(newState.error).toBe(null);
    });
  });
});
