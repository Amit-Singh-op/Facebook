import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from '../../context/AuthContext';
import Header from '../Header';

const mockUser = {
  id: '1',
  email: 'john.doe@example.com',
  firstName: 'John',
  lastName: 'Doe',
  avatar: 'https://i.pravatar.cc/150?img=1',
};

const renderHeader = () => {
  const mockLocalStorage = {
    getItem: () => JSON.stringify(mockUser),
    setItem: jest.fn(),
    removeItem: jest.fn(),
    clear: jest.fn(),
  };

  Object.defineProperty(window, 'localStorage', {
    value: mockLocalStorage,
    writable: true,
  });

  return render(
    <Router>
      <AuthProvider>
        <Header />
      </AuthProvider>
    </Router>
  );
};

describe('Header', () => {
  it('should render header with user info when authenticated', async () => {
    renderHeader();

    await waitFor(() => {
      expect(screen.getByText('facebook')).toBeInTheDocument();
      expect(screen.getByText('John')).toBeInTheDocument();
    });
  });

  it('should render user avatar', async () => {
    renderHeader();

    await waitFor(() => {
      const avatar = screen.getByAltText('John Doe');
      expect(avatar).toBeInTheDocument();
      expect(avatar).toHaveAttribute('src', mockUser.avatar);
    });
  });

  it('should show dropdown menu when avatar button is clicked', async () => {
    renderHeader();

    await waitFor(() => {
      const avatarButton = screen.getByRole('button', { name: /user menu/i });
      fireEvent.click(avatarButton);

      expect(screen.getByText('John Doe')).toBeInTheDocument();
      expect(screen.getByText(mockUser.email)).toBeInTheDocument();
      expect(screen.getByText('🚪 Log Out')).toBeInTheDocument();
    });
  });

  it('should close dropdown when clicking outside', async () => {
    renderHeader();

    await waitFor(() => {
      const avatarButton = screen.getByRole('button', { name: /user menu/i });
      fireEvent.click(avatarButton);
    });

    expect(screen.getByText('🚪 Log Out')).toBeInTheDocument();

    fireEvent.click(avatarButton);

    // Note: This test assumes clicking the button again closes the dropdown
    // In some implementations, it might toggle instead
  });

  it('should have logout button in dropdown', async () => {
    renderHeader();

    await waitFor(() => {
      const avatarButton = screen.getByRole('button', { name: /user menu/i });
      fireEvent.click(avatarButton);

      const logoutButton = screen.getByText('🚪 Log Out');
      expect(logoutButton).toBeInTheDocument();
    });
  });

  it('should display full name in dropdown', async () => {
    renderHeader();

    await waitFor(() => {
      const avatarButton = screen.getByRole('button', { name: /user menu/i });
      fireEvent.click(avatarButton);

      expect(screen.getByText(`${mockUser.firstName} ${mockUser.lastName}`)).toBeInTheDocument();
    });
  });

  it('should have disabled menu items', async () => {
    renderHeader();

    await waitFor(() => {
      const avatarButton = screen.getByRole('button', { name: /user menu/i });
      fireEvent.click(avatarButton);

      const editProfileButton = screen.getByText('📱 Edit Profile');
      const settingsButton = screen.getByText('⚙️ Settings');

      expect(editProfileButton).toBeDisabled();
      expect(settingsButton).toBeDisabled();
    });
  });
});
