# Authentication System Documentation

## Overview

This Facebook-like application implements a complete authentication experience entirely on the frontend using mock data. The system includes login, signup, password reset, and session management with persistent storage.

## Features

### 1. **Login Page** (`/src/pages/LoginPage.js`)
- Email/password authentication
- Password visibility toggle
- Demo account buttons for easy testing
- Forgot password link
- Signup link for new users
- Loading states and error feedback
- Form validation
- Responsive design (mobile-first)

**Demo Accounts:**
- John Doe: `john.doe@example.com` / `password123`
- Jane Smith: `jane.smith@example.com` / `secure456`
- Bob Wilson: `bob.wilson@example.com` / `bobwilson789`

### 2. **Signup Page** (`/src/pages/SignupPage.js`)
- First name and last name fields
- Email validation
- Password strength validation (minimum 6 characters)
- Confirm password matching
- Password visibility toggle
- Error feedback for existing emails
- Login link for existing users
- Responsive design

**Validation Rules:**
- First name and last name required
- Email format validation
- Password minimum 6 characters
- Passwords must match
- Email uniqueness check

### 3. **Password Reset Page** (`/src/pages/ForgotPasswordPage.js`)
- Email lookup
- Success confirmation screen
- Auto-redirect to login (3 seconds)
- Back button navigation
- Error handling for non-existent emails
- Responsive design

### 4. **Feed Page** (`/src/pages/FeedPage.js`)
- Protected route (requires authentication)
- Displays welcome message with user's first name
- Header with user session info
- Starting point for authenticated users

## Architecture

### Context & State Management

#### AuthContext (`/src/context/AuthContext.js`)
Manages all authentication state and operations:

**State:**
```javascript
{
  user: { id, email, firstName, lastName, avatar, bio, joinedDate },
  isAuthenticated: boolean,
  loading: boolean,
  error: string | null,
  resetPasswordEmail: string | null,
}
```

**Actions:**
- `login(email, password)` - Authenticate user
- `signup(firstName, lastName, email, password, confirmPassword)` - Create new account
- `resetPassword(email)` - Request password reset
- `logout()` - Clear authentication
- `clearError()` - Clear error messages

#### AuthReducer (`/src/context/authReducer.js`)
Handles state transitions for all auth operations:

**Action Types:**
- `LOGIN_START`, `LOGIN_SUCCESS`, `LOGIN_ERROR`
- `SIGNUP_START`, `SIGNUP_SUCCESS`, `SIGNUP_ERROR`
- `RESET_PASSWORD_START`, `RESET_PASSWORD_SUCCESS`, `RESET_PASSWORD_ERROR`
- `LOGOUT`
- `RESTORE_SESSION`
- `CLEAR_ERROR`

### Components

#### AuthProvider
Wraps the application and provides auth context to all components. Automatically:
- Restores session from localStorage on mount
- Persists user to localStorage on login/logout
- Simulates network delays (800ms) for realistic UX

#### ProtectedRoute (`/src/components/ProtectedRoute.js`)
Guards protected pages:
```javascript
<ProtectedRoute>
  <FeedPage />
</ProtectedRoute>
```
- Redirects to `/login` if not authenticated
- Allows access to protected component if authenticated

#### Header (`/src/components/Header.js`)
Displays when authenticated:
- User avatar (from mock data)
- User's first name
- Dropdown menu with:
  - Full name and email
  - Edit Profile (placeholder)
  - Settings (placeholder)
  - Dark Mode (placeholder)
  - Logout button
- Responsive design with mobile optimizations
- Smooth animations

## Session Management

### Persistence
- User data stored in `localStorage` under key `auth_user`
- Automatically restored on app reload
- Cleared on logout

### Example localStorage entry:
```json
{
  "id": "1",
  "email": "john.doe@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "avatar": "https://i.pravatar.cc/150?img=1",
  "bio": "Software engineer and coffee enthusiast",
  "joinedDate": "2020-01-15"
}
```

## Mock Data

### Mock Users (`/src/mocks/mockUsers.json`)
Contains pre-populated users for testing:

```javascript
{
  id: string,
  email: string,
  password: string (for login only),
  firstName: string,
  lastName: string,
  avatar: URL string,
  bio: string,
  joinedDate: ISO date string
}
```

**Note:** Passwords are stored in mock data for demonstration only. In production, passwords are never stored client-side.

## Styling

### Color Palette (Facebook-inspired)
- Primary: `#1877f2` (Facebook Blue)
- Error: `#cc0000` (Red)
- Success: `#31a24c` (Green)
- Background: `#f0f2f5` (Light Gray)
- Text: `#1c1e21` (Dark Gray)
- Border: `#ccc` / `#e5e7eb` (Light Gray)

### Responsive Breakpoints
- Desktop: 640px+
- Tablet: 480px - 640px
- Mobile: < 480px

### Key Styling Files
- `/src/styles/auth.css` - Auth pages (login, signup, forgot password)
- `/src/styles/header.css` - Header component
- `/src/styles/feed.css` - Feed page
- `/src/styles/index.css` - Global styles
- `/src/styles/app.css` - App container

## Testing

### Test Coverage

#### Unit Tests for Reducer (`authReducer.test.js`)
- Initial state
- All action types (LOGIN, SIGNUP, RESET_PASSWORD, LOGOUT, etc.)
- State transitions
- Error handling
- Session restoration

#### Integration Tests for Context (`AuthContext.test.js`)
- Provider initialization
- Login with valid/invalid credentials
- Signup flow
- Logout
- Session restoration from localStorage
- Error clearing

#### UI Component Tests
- **LoginPage.test.js**: Form rendering, validation, error states, demo logins
- **SignupPage.test.js**: Form rendering, password matching, email uniqueness
- **Header.test.js**: User display, dropdown menu, logout
- **ProtectedRoute.test.js**: Access control, redirects

### Running Tests
```bash
# Run all tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run tests in watch mode
npm run test:watch
```

### Test Files
All test files use `@testing-library/react` for component testing and follow standard Jest conventions.

## User Flow

### Login Flow
1. User visits `/login`
2. Enters email and password
3. Clicks "Log In" or demo button
4. AuthContext validates credentials against mock data
5. On success:
   - User saved to state and localStorage
   - Redirected to `/feed`
   - Header displays user avatar and name
6. On failure:
   - Error message displayed
   - Form remains ready for retry

### Signup Flow
1. User visits `/signup`
2. Fills in first name, last name, email, password
3. Confirms password
4. Clicks "Sign Up"
5. Validation checks:
   - All fields required
   - Password ≥ 6 characters
   - Passwords match
   - Email not already registered
6. On success:
   - New user created (in-memory)
   - User logged in automatically
   - Redirected to `/feed`
7. On failure:
   - Error message displayed
   - User can correct and retry

### Password Reset Flow
1. User visits `/forgot-password` from login page
2. Enters email address
3. Clicks "Search"
4. If email found:
   - Success screen shown
   - Message indicates check email
   - Auto-redirects to login in 3 seconds
5. If email not found:
   - Error message displayed
   - User can retry

### Protected Route Flow
1. User tries to access `/feed` without authentication
2. ProtectedRoute checks `isAuthenticated`
3. If false: Redirects to `/login`
4. If true: Renders FeedPage
5. Session persists across page reloads via localStorage

## Routing Structure

```
/ → /login (redirect)
/login → LoginPage (public)
/signup → SignupPage (public)
/forgot-password → ForgotPasswordPage (public)
/feed → FeedPage (protected)
```

## Error Handling

### Login Errors
- "Invalid email or password" - Credentials don't match

### Signup Errors
- "Passwords do not match" - Confirm password doesn't match
- "Password must be at least 6 characters" - Password too short
- "Email already registered" - Email exists in mock data

### Password Reset Errors
- "Email not found" - Email doesn't exist in mock data

### Session Errors
- Invalid localStorage data is silently cleared and session is reset

## Performance Considerations

1. **Mocked Network Delays**: 800ms delay on auth operations simulates real backend latency
2. **Loading States**: UI shows loading feedback during operations
3. **Optimistic Updates**: Session changes immediately update header
4. **Lazy Hydration**: Session restored on app mount
5. **Efficient Re-renders**: useCallback prevents unnecessary function recreations

## Security Notes (Frontend Only)

⚠️ **This is a frontend-only implementation for demonstration:**
- No real authentication backend
- Passwords visible in mock data (for testing only)
- Session stored in localStorage (not secure)
- No HTTPS enforcement
- No CSRF protection

**In production, you would need:**
- Secure backend authentication
- Password hashing (bcrypt)
- JWT tokens
- HTTP-only cookies
- HTTPS
- CORS policies
- Input sanitization
- Rate limiting

## Future Enhancements

- [ ] Email verification
- [ ] Two-factor authentication
- [ ] Social login (OAuth)
- [ ] Profile management page
- [ ] Change password functionality
- [ ] Session management (multiple devices)
- [ ] Account recovery options
- [ ] Biometric authentication
- [ ] Dark mode toggle
- [ ] Localization (i18n)

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari 14+, Chrome Mobile)

## Accessibility

- ARIA labels on icon buttons
- Semantic HTML (form, button elements)
- Focus states on interactive elements
- Error announcements
- Keyboard navigation support
- Color contrast ratios meet WCAG AA standards
