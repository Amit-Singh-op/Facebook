# Demo Guide - Authentication Experience

## Getting Started

### 1. Start the Application
```bash
npm install
npm run dev
```
The app will open at `http://localhost:3000`

### 2. You'll Be Redirected to Login
The initial route `/` automatically redirects to `/login`

---

## Demo Account Credentials

Use these credentials to test the authentication system:

### Account 1: John Doe
- **Email**: `john.doe@example.com`
- **Password**: `password123`
- **Role**: Software Engineer
- **Bio**: Software engineer and coffee enthusiast

### Account 2: Jane Smith
- **Email**: `jane.smith@example.com`
- **Password**: `secure456`
- **Role**: Designer
- **Bio**: Designer and creative thinker

### Account 3: Bob Wilson
- **Email**: `bob.wilson@example.com`
- **Password**: `bobwilson789`
- **Role**: Product Manager
- **Bio**: Product manager at tech startup

---

## Login Page Demo (`/login`)

### Quick Login (Recommended)
1. **Click "Demo (John Doe)"** button
2. System simulates 800ms network delay
3. You'll be redirected to `/feed`
4. Header now shows "John" with avatar

### Manual Login
1. Enter email: `john.doe@example.com`
2. Enter password: `password123`
3. Click **"Log In"** button
4. See loading state: "Logging in..."
5. Auto-redirect to feed on success

### Test Error Handling
1. Enter any email and wrong password
2. Click "Log In"
3. See error message: "Invalid email or password"
4. Form remains ready for retry
5. No page reload needed

### Password Visibility
1. In password field, click the **👁️ eye icon**
2. Password becomes visible (text type)
3. Click again to hide (password type)

### Forgot Password
1. Click **"Forgotten password?"** link
2. Enter any email address
3. Click **"Search"**
4. See success page or error

---

## Signup Page Demo (`/signup`)

### Create New Account
1. Click **"Create new account"** link from login
2. Fill in form:
   - **First name**: Any name (e.g., "Alice")
   - **Last name**: Any surname (e.g., "Wonder")
   - **Email**: New unique email (e.g., "alice@example.com")
   - **Password**: Minimum 6 characters
   - **Confirm Password**: Must match
3. Click **"Sign Up"**
4. Auto-login and redirect to feed

### Test Validation

#### Password Mismatch
1. Enter password: `password123`
2. Enter different confirm: `different`
3. Click "Sign Up"
4. See error: "Passwords do not match"

#### Password Too Short
1. Enter both passwords: `pass` (4 characters)
2. Click "Sign Up"
3. See error: "Password must be at least 6 characters"

#### Email Already Exists
1. Try to sign up with `john.doe@example.com`
2. See error: "Email already registered"
3. Try with a different email

#### Form Validation
1. Leave any field empty
2. "Sign Up" button is disabled
3. Button text remains "Sign Up" (not grayed out, but disabled)
4. Fill all fields to enable button

---

## Password Reset Demo (`/forgot-password`)

### From Login Page
1. On login page, click **"Forgotten password?"**
2. You're on `/forgot-password` page

### Successful Reset
1. Enter valid email: `john.doe@example.com`
2. Click **"Search"**
3. See success screen:
   - Green checkmark icon (✓)
   - "Check Your Email" heading
   - Message about password reset instructions
4. Auto-redirect to login in 3 seconds
5. Or click **"Back to Login"** manually

### Email Not Found
1. Enter non-existent email: `notreal@example.com`
2. Click **"Search"**
3. See error: "Email not found"
4. Form ready for retry

### Navigation
- **Cancel button**: Returns to login without action
- **Back button**: At top left, returns to login
- **Back to Login link**: On success screen

---

## Authenticated State Demo (`/feed`)

### After Login
1. You're on `/feed` page
2. Welcome message shows: "Welcome, [FirstName]!"
3. Header displays:
   - **Avatar**: User's avatar image (32x32px)
   - **Name**: User's first name
   - **Facebook logo**: Left side of header

### Header Dropdown
1. Click the avatar button
2. Dropdown appears with:
   - **User section**: Avatar + Full name + Email
   - **Menu items**:
     - 📱 Edit Profile (disabled)
     - ⚙️ Settings (disabled)
     - 🌙 Dark Mode (disabled)
   - **Logout button**: 🚪 Log Out (red)

### Logout
1. Click avatar to open dropdown
2. Click **"🚪 Log Out"**
3. Redirect to `/login`
4. Session cleared from localStorage
5. Previous session data gone

### Try Accessing Feed Without Auth
1. Manually go to `/feed` after logout
2. Redirected back to `/login`
3. Proves ProtectedRoute works

---

## Session Persistence Demo

### Store Session
1. Login with any account
2. Open browser DevTools → Application → LocalStorage
3. Look for key: `auth_user`
4. See full user object with id, email, name, avatar, etc.

### Reload Page
1. Logged in, on `/feed`
2. Press F5 or refresh page
3. Session automatically restored
4. Still shows same user in header
5. No need to login again

### Close and Reopen
1. Logged in with John
2. Close the browser tab/window
3. Reopen application
4. Still logged in as John
5. Session persists across browser restarts

### Clear Session
1. Logout
2. Check LocalStorage
3. `auth_user` key is removed
4. Next login creates new entry

---

## Responsive Design Demo

### Test Different Screen Sizes
Open DevTools (F12) and toggle device toolbar

#### Mobile (320px - 480px)
1. Header becomes more compact
2. Avatar button no longer shows name
3. Search box hidden or minimized
4. Auth forms stack vertically
5. Buttons full width
6. Touch-friendly sizes (44px+ tap targets)

#### Tablet (480px - 768px)
1. Form displays side-by-side inputs
2. Header shows compact layout
3. Everything readable at normal zoom
4. Dropdown positioned correctly
5. Scrolling smooth

#### Desktop (768px+)
1. Full layout with all elements
2. Optimal spacing
3. Smooth animations visible
4. Hover states work
5. Perfect readability

---

## Error Handling Demo

### Network Simulation
1. Login triggers 800ms delay
2. Button shows "Logging in..." during delay
3. Form disabled during operation
4. Simulates real API call

### Error States
1. **Invalid Credentials**: Show inline error message
2. **Password Mismatch**: Error before submission
3. **Short Password**: Error before submission
4. **Email Exists**: Error during submission
5. **Email Not Found**: Error in password reset

### Error Clearing
1. See any error message
2. Clear the field with the error
3. Error message stays (until cleared via `clearError`)
4. Can retry immediately
5. No page reload needed

---

## Testing Interactive Features

### Password Toggle
1. Password field shows **👁️ icon**
2. Click to toggle visibility
3. Type updates show in real-time
4. Works on both login and signup

### Button States
- **Disabled**: When inputs incomplete or operation in progress
- **Enabled**: When all inputs valid
- **Loading**: Text changes to show operation status
- **Hover**: Color darkens on desktop

### Form Validation
- **Real-time**: Email format validated
- **On Submit**: All fields checked
- **Cross-field**: Passwords compared
- **Database**: Email uniqueness checked

### Navigation
- **Logo**: Non-functional (placeholder)
- **Links**: Navigate between auth pages
- **Browser back**: Works with history
- **Programmatic redirect**: On success/failure

---

## Visual Design Elements

### Colors
- **Blue (#1877f2)**: Primary buttons, logo, links
- **Green (#31a24c)**: Success states, demo buttons
- **Red (#cc0000)**: Logout button, errors
- **Gray (#f0f2f5)**: Background
- **White**: Cards, input fields

### Animations
- **Form focus**: 0.2s ease color change
- **Dropdown**: Slide down animation
- **Buttons**: Smooth color transition on hover
- **Success icon**: Scale-in animation
- **Loading**: Text change without animation

### Shadows
- **Cards**: Subtle elevation shadow
- **Dropdown**: Darker shadow for depth
- **Input focus**: Colored glow effect

---

## Common Tasks

### Log In
1. Login page → Email + Password → "Log In" button
2. **Or** Click demo account button

### Sign Up
1. "Create new account" link → Fill form → "Sign Up"
2. Auto-logs in on success

### Forgot Password
1. "Forgotten password?" link → Enter email → "Search"
2. See success or error message

### Change User
1. Logout (avatar dropdown → "Log Out")
2. Login as different account

### Test Mobile View
1. DevTools (F12) → Toggle device toolbar (Ctrl+Shift+M)
2. Select device or custom size
3. Try interacting on mobile layout

### Clear All Data
1. DevTools → Application → LocalStorage
2. Delete `auth_user` key
3. Logout automatically triggered on reload

---

## Keyboard Navigation

### Login/Signup Forms
- **Tab**: Move between fields
- **Shift+Tab**: Previous field
- **Enter**: Submit form
- **Space**: Toggle password visibility (on button)

### Dropdown Menu
- **Tab**: Navigate to avatar button
- **Enter/Space**: Open dropdown
- **Arrow Down**: Next menu item (if implemented)
- **Escape**: Close dropdown
- **Enter**: Activate menu item

### Buttons
- **Tab**: Focus button
- **Enter/Space**: Activate
- **Mouse click**: Normal activation

---

## Accessibility Testing

### Screen Reader
- All buttons have accessible names
- Form labels associated with inputs
- Error messages announced
- Loading states communicated

### Keyboard Only
- All interactive elements accessible
- No keyboard traps
- Logical tab order
- Focus visible on all elements

### Color Contrast
- Text on background ≥ 4.5:1 ratio
- Meets WCAG AA standard
- Readable for color-blind users

---

## Troubleshooting

### Button Not Responding
- Check if form is valid
- Check if operation in progress
- Try clearing error message

### Redirect Not Working
- Clear localStorage
- Check browser console for errors
- Verify routing is configured

### Session Not Persisting
- Check if localStorage is enabled
- Try clearing browser cache
- Verify auth user is saving to localStorage

### Password Toggle Not Working
- Eye icon might be out of view
- Zoom out browser if needed
- Try clicking different area of input

### Mobile View Issues
- Zoom to 100% for better view
- Check screen orientation
- Try different device preset in DevTools

---

## Performance Tips

### Faster Testing
- Use demo account buttons (auto-fills email)
- Use simple passwords for signup testing
- Browser DevTools: Disable throttling for speed
- Use keyboard shortcuts (Tab, Enter)

### Optimization Observations
- 800ms simulated delay for realism
- Form responds immediately to input
- Animations smooth and snappy
- No layout shift (CLS = 0)
- Images lazy-loaded via placeholder service

---

## What's Next

Try exploring:
1. ✅ All auth flows
2. ✅ Form validation
3. ✅ Error handling
4. ✅ Session persistence
5. ✅ Responsive design
6. ✅ Accessibility
7. ✅ Browser DevTools
8. ✅ Keyboard navigation

Then check the code:
- `/src/context/AuthContext.js` - Main auth logic
- `/src/pages/LoginPage.js` - Login UI
- `/src/components/Header.js` - User header
- `/src/styles/auth.css` - Form styling
