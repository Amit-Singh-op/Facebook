# Component & Route Reference

## 🗺️ Routing Structure

```
App.js (BrowserRouter)
  ├── / (redirect to /login)
  ├── /login (LoginPage)
  ├── /signup (SignupPage)
  ├── /forgot-password (ForgotPasswordPage)
  └── /feed (ProtectedRoute → FeedPage)
```

---

## 📄 Pages

### LoginPage (`src/pages/LoginPage.js`)
**Route**: `/login`  
**Access**: Public (redirect to /feed if authenticated)

**Props**: None  
**State**:
- email: string
- password: string
- showPassword: boolean

**Key Features**:
- Email and password inputs
- Password visibility toggle
- "Log In" button (disables when empty)
- Demo account buttons (John Doe, Jane Smith)
- "Forgotten password?" link
- "Create new account" link
- Error message display
- Loading state during login

**Uses**:
- useAuth hook
- useNavigate from react-router-dom
- useEffect for redirect logic

**Styling**: `src/styles/auth.css`

---

### SignupPage (`src/pages/SignupPage.js`)
**Route**: `/signup`  
**Access**: Public (redirect to /feed if authenticated)

**State**:
- formData: { firstName, lastName, email, password, confirmPassword }
- showPassword: boolean
- showConfirmPassword: boolean

**Key Features**:
- First name and last name inputs
- Email input
- Password and confirm password fields
- Password visibility toggles
- Form validation (password match, length, email uniqueness)
- "Sign Up" button (disables when incomplete)
- "Log in" link
- Error message display
- Loading state during signup

**Validation Rules**:
- All fields required
- Password ≥ 6 characters
- Passwords must match
- Email must be unique (not in mockUsers.json)

**Styling**: `src/styles/auth.css`

---

### ForgotPasswordPage (`src/pages/ForgotPasswordPage.js`)
**Route**: `/forgot-password`  
**Access**: Public

**State**:
- email: string
- submitted: boolean

**Key Features**:
- Email input
- "Search" button
- "Cancel" button
- Back button
- Success screen (animated checkmark)
- Auto-redirect to login (3 seconds)
- Error handling for non-existent emails

**Two Screens**:
1. **Email Lookup**: Enter email, click Search
2. **Success Confirmation**: Shows checkmark, email, auto-redirects

**Styling**: `src/styles/auth.css`

---

### FeedPage (`src/pages/FeedPage.js`)
**Route**: `/feed`  
**Access**: Protected (ProtectedRoute)

**Props**: None  
**Components**: Header

**Key Features**:
- Displays "Welcome, {firstName}!"
- Shows authenticated session message
- Header with user info
- Placeholder for future feed content

**Styling**: `src/styles/feed.css`

---

## 🧩 Components

### Header (`src/components/Header.js`)
**Used In**: FeedPage, any authenticated page

**Props**: None  
**Hook**: useAuth

**State**:
- showDropdown: boolean

**Features**:
- Displays user avatar (32x32px)
- Shows user's first name
- Facebook logo
- Search box (disabled placeholder)
- User profile button (click to toggle dropdown)
- Dropdown menu showing:
  - User's full name
  - User's email
  - Edit Profile (disabled)
  - Settings (disabled)
  - Dark Mode (disabled)
  - Logout button (red, 🚪 icon)

**Styling**: `src/styles/header.css`

**Responsive**:
- Mobile (< 768px): Avatar-only button, no name
- Tablet+: Avatar + first name

---

### ProtectedRoute (`src/components/ProtectedRoute.js`)
**Used In**: App.js routing

**Props**:
- children: React.ReactNode

**Logic**:
```
if (isAuthenticated) return children
else return Navigate to /login
```

**Hook**: useAuth

**Features**:
- Guards protected pages
- Redirects unauthenticated users to login
- Uses React Router's Navigate component

---

## 🎯 Context & Hooks

### useAuth Hook
**Location**: `src/context/AuthContext.js`

**Returns**:
```javascript
{
  user: { id, email, firstName, lastName, avatar, bio, joinedDate } | null,
  isAuthenticated: boolean,
  loading: boolean,
  error: string | null,
  resetPasswordEmail: string | null,
  login: (email, password) => Promise<{success, error?}>,
  signup: (firstName, lastName, email, password, confirmPassword) => Promise<{success, error?}>,
  resetPassword: (email) => Promise<{success, error?}>,
  logout: () => void,
  clearError: () => void
}
```

**Usage**:
```jsx
const { user, isAuthenticated, login, logout } = useAuth();

// In login handler
await login(email, password);

// In logout handler
logout();

// Display user
if (isAuthenticated) {
  return <div>{user.firstName}</div>;
}
```

**Throws**: Error if used outside AuthProvider

---

### AuthContext Provider
**Location**: `src/context/AuthContext.js`

**Wraps**: Entire application in App.js

**Provides**: useAuth hook access to all children

**Side Effects**:
- Restores session from localStorage on mount
- Persists user to localStorage when auth state changes
- Clears localStorage on logout

**Usage**:
```jsx
<AuthProvider>
  <App />
</AuthProvider>
```

---

## 📊 Auth Methods

### login(email, password)
**Params**:
- email: string (required)
- password: string (required)

**Returns**: Promise<{success: boolean, error?: string}>

**Process**:
1. Dispatch LOGIN_START
2. Wait 800ms (network simulation)
3. Check credentials against mockUsers
4. On success: Dispatch LOGIN_SUCCESS → Save to localStorage → Resolve
5. On failure: Dispatch LOGIN_ERROR → Resolve with error

**Component Usage**:
```jsx
const { login } = useAuth();
const result = await login('john@example.com', 'password123');
```

---

### signup(firstName, lastName, email, password, confirmPassword)
**Params**:
- firstName: string (required)
- lastName: string (required)
- email: string (required)
- password: string (required, ≥6 chars)
- confirmPassword: string (must match password)

**Returns**: Promise<{success: boolean, error?: string}>

**Validations**:
- Passwords match
- Password ≥ 6 characters
- Email not already registered

**Process**:
1. Dispatch SIGNUP_START
2. Validate inputs
3. Check email uniqueness
4. On success: Create user → Dispatch SIGNUP_SUCCESS → Save to localStorage → Resolve
5. On failure: Dispatch SIGNUP_ERROR → Resolve with error

**Component Usage**:
```jsx
const { signup } = useAuth();
const result = await signup('John', 'Doe', 'john@example.com', 'pass123', 'pass123');
```

---

### resetPassword(email)
**Params**:
- email: string (required)

**Returns**: Promise<{success: boolean, error?: string}>

**Process**:
1. Dispatch RESET_PASSWORD_START
2. Check if email exists in mockUsers
3. On success: Dispatch RESET_PASSWORD_SUCCESS → Resolve
4. On failure: Dispatch RESET_PASSWORD_ERROR → Resolve with error

**Component Usage**:
```jsx
const { resetPassword } = useAuth();
const result = await resetPassword('john@example.com');
```

---

### logout()
**Params**: None

**Process**:
1. Dispatch LOGOUT
2. Clear localStorage
3. No return value (void)

**Component Usage**:
```jsx
const { logout } = useAuth();
logout(); // User is logged out immediately
```

---

### clearError()
**Params**: None

**Process**:
1. Dispatch CLEAR_ERROR
2. Sets error to null

**Component Usage**:
```jsx
const { clearError } = useAuth();
clearError(); // Error message cleared
```

---

## 🧪 Test Files

### authReducer.test.js
**Location**: `src/context/__tests__/authReducer.test.js`  
**Coverage**: All 12 action types  
**Tests**:
- Initial state
- LOGIN_START/SUCCESS/ERROR
- SIGNUP_START/SUCCESS/ERROR
- RESET_PASSWORD_START/SUCCESS/ERROR
- LOGOUT
- RESTORE_SESSION
- CLEAR_ERROR

---

### AuthContext.test.js
**Location**: `src/context/__tests__/AuthContext.test.js`  
**Tests**:
- Provider initialization
- Login with valid/invalid credentials
- Session persistence
- Session restoration
- Logout
- useAuth hook error handling
- Error clearing

---

### LoginPage.test.js
**Location**: `src/pages/__tests__/LoginPage.test.js`  
**Tests**:
- Form rendering
- Demo buttons
- Error message display
- Loading state
- Password visibility toggle
- Button disabled state
- Link navigation

---

### SignupPage.test.js
**Location**: `src/pages/__tests__/SignupPage.test.js`  
**Tests**:
- Form rendering
- Password matching validation
- Password length validation
- Email uniqueness validation
- Password visibility toggle
- Button disabled state
- Loading state
- Link navigation

---

### Header.test.js
**Location**: `src/components/__tests__/Header.test.js`  
**Tests**:
- User info display
- Avatar rendering
- Dropdown menu
- Logout button
- Full name in dropdown
- Email display
- Menu item states

---

### ProtectedRoute.test.js
**Location**: `src/components/__tests__/ProtectedRoute.test.js`  
**Tests**:
- Protected component renders when authenticated
- Redirect to login when not authenticated
- Route protection logic

---

### authFlow.integration.test.js
**Location**: `src/__tests__/authFlow.integration.test.js`  
**Tests**:
- Complete login flow
- Complete signup flow
- Complete logout flow
- Session persistence across reloads
- Protected route access control
- Password reset flow
- Error handling scenarios
- Demo account testing

---

## 🎨 Styling Reference

### Global Styles (`src/styles/index.css`)
- Reset (*, body, #root)
- Font family and sizing
- Default colors and line-height
- Link and button styling

### App Styles (`src/styles/app.css`)
- App container

### Auth Styles (`src/styles/auth.css`) - Largest file
- `.auth-container`: Full viewport flex container
- `.auth-wrapper`: Max-width 432px centered card
- `.auth-card`: White card with shadow and padding
- `.auth-form`: Flex column layout
- `.form-group`: Input wrapper
- `.form-row`: Grid for side-by-side inputs (2 columns desktop, 1 mobile)
- Form inputs with focus states
- Buttons (primary blue, secondary gray, demo green)
- Error message styling (red background)
- Password visibility toggle positioning
- Forgot password and signup links
- Responsive styles for mobile/tablet

### Header Styles (`src/styles/header.css`)
- `.header`: Sticky white header with shadow
- `.header-container`: Max-width with flex layout
- `.header-logo`: Facebook blue logo
- `.header-search`: Disabled search box
- `.user-profile`: Avatar button with dropdown trigger
- `.avatar-button`: User button with image and name
- `.dropdown-menu`: Right-aligned menu with animations
- `.dropdown-item`: Menu items with hover states
- Responsive adjustments (avatar-only on mobile)

### Feed Styles (`src/styles/feed.css`)
- `.feed-container`: Full viewport flex
- `.feed-main`: Scrollable content area
- `.feed-welcome`: Centered welcome message card
- Responsive adjustments

---

## 🔄 Data Flow Diagram

```
User Input
    ↓
LoginPage/SignupPage Component
    ↓
useAuth Hook
    ↓
AuthContext.login() / signup() / resetPassword()
    ↓
authReducer (dispatch action)
    ↓
State Update + localStorage Update
    ↓
useEffect monitors state
    ↓
Component re-renders with new state
    ↓
Auto-redirect on success
    ↓
Show error message on failure
```

---

## 🚦 State Transitions

### Login Flow
```
Initial State
    ↓
User clicks Log In
    ↓
Dispatch LOGIN_START (loading = true)
    ↓
Wait 800ms + validate credentials
    ↓
If Valid:
  Dispatch LOGIN_SUCCESS (set user, loading = false)
  Save to localStorage
  Navigation effect triggers → redirect to /feed

If Invalid:
  Dispatch LOGIN_ERROR (set error, loading = false)
  Form remains visible for retry
```

### Session Restoration Flow
```
App Mounts
    ↓
AuthProvider useEffect runs
    ↓
localStorage.getItem('auth_user')
    ↓
If Found:
  Dispatch RESTORE_SESSION (set user, isAuthenticated = true)
  Render content normally

If Not Found:
  Keep initial state
  Show login page on first navigation
```

---

## 📦 Component Props & State Summary

| Component | Props | State | Hooks |
|-----------|-------|-------|-------|
| LoginPage | None | email, password, showPassword | useAuth, useNavigate, useEffect |
| SignupPage | None | formData, showPassword, showConfirmPassword | useAuth, useNavigate, useEffect |
| ForgotPasswordPage | None | email, submitted | useAuth, useNavigate, useEffect |
| FeedPage | None | None | useAuth |
| Header | None | showDropdown | useAuth, useNavigate, useState |
| ProtectedRoute | children | None | useAuth |

---

## 🔑 Key Props & Methods Passed Down

### Via Context (useAuth)
- user
- isAuthenticated
- loading
- error
- resetPasswordEmail
- login()
- signup()
- resetPassword()
- logout()
- clearError()

### Via Route (React Router)
- useNavigate()
- useLocation()
- Navigate component

---

## 📚 Quick API Reference

### AuthContext Methods
```jsx
// Login
const { login, loading, error } = useAuth();
await login('email@example.com', 'password');

// Signup
const { signup } = useAuth();
await signup('First', 'Last', 'email@example.com', 'pass', 'pass');

// Reset Password
const { resetPassword } = useAuth();
await resetPassword('email@example.com');

// Logout
const { logout } = useAuth();
logout();

// Clear Error
const { clearError } = useAuth();
clearError();

// Check Auth
const { isAuthenticated, user } = useAuth();
if (isAuthenticated) {
  console.log(user.firstName);
}
```

---

## 🎯 Component Dependencies

```
App.js
├── Router (React Router)
├── Routes
│   ├── /login → LoginPage
│   │   └── uses useAuth
│   ├── /signup → SignupPage
│   │   └── uses useAuth
│   ├── /forgot-password → ForgotPasswordPage
│   │   └── uses useAuth
│   └── /feed → ProtectedRoute
│       └── FeedPage
│           └── Header
│               └── uses useAuth
└── AuthProvider (wraps everything)
    └── Provides useAuth hook to all children
```

---

This reference should help you quickly navigate and understand the component structure and data flow!
