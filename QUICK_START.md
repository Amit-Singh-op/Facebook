# Quick Start Guide

## Installation & Running

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
App opens at `http://localhost:3000` (auto-redirects to `/login`)

### 3. Run Tests
```bash
npm test                    # Run all tests
npm test -- --coverage     # With coverage report
npm run test:watch         # Watch mode
```

---

## Quick Demo (< 2 minutes)

### Fastest Way to Test
1. App loads → Login page appears
2. Click **"Demo (John Doe)"** button
3. Wait ~1 second (network simulation)
4. See feed page with "Welcome, John!"
5. Header shows avatar + "John"
6. Click avatar → Dropdown menu
7. Click "🚪 Log Out"
8. Back at login page

### Test Each Feature
- **Login**: Use John Doe demo account
- **Signup**: Click "Create new account" → Fill form
- **Forgot Password**: Click link → Enter email
- **Session Persist**: F5 to reload (stays logged in)
- **Mobile**: DevTools (F12) → Toggle device toolbar

---

## Demo Credentials

```
Email: john.doe@example.com
Password: password123

Email: jane.smith@example.com
Password: secure456

Email: bob.wilson@example.com
Password: bobwilson789
```

Or create a new account during signup!

---

## File Locations

| Feature | File |
|---------|------|
| Auth Logic | `src/context/AuthContext.js` |
| State Reducer | `src/context/authReducer.js` |
| Login UI | `src/pages/LoginPage.js` |
| Signup UI | `src/pages/SignupPage.js` |
| Password Reset | `src/pages/ForgotPasswordPage.js` |
| Protected Page | `src/pages/FeedPage.js` |
| User Header | `src/components/Header.js` |
| Route Guard | `src/components/ProtectedRoute.js` |
| Styling | `src/styles/auth.css` |
| Tests | `src/**/__tests__/` |

---

## Architecture Overview

```
App.js (Router + Routes)
  ↓
AuthProvider (Context + State)
  ├── LoginPage (public route)
  ├── SignupPage (public route)
  ├── ForgotPasswordPage (public route)
  └── ProtectedRoute
      └── FeedPage (protected route)
```

---

## How It Works

### Login
1. Enter email + password → Click "Log In"
2. AuthContext validates against mockUsers.json
3. If valid: Save user to state + localStorage → Redirect to `/feed`
4. If invalid: Show error message

### Signup
1. Fill form with new account info
2. Client validates: password match, length, email uniqueness
3. If valid: Create user (in-memory) → Auto-login → Redirect to `/feed`
4. If invalid: Show specific error

### Session
1. On app load: Check localStorage for `auth_user` key
2. If found: Restore user + set isAuthenticated
3. On logout: Clear user + localStorage
4. On page reload: Session restored automatically

### Protected Route
1. Trying to access `/feed` without auth?
2. ProtectedRoute checks isAuthenticated
3. If false: Redirect to `/login`
4. If true: Show FeedPage

---

## Key Commands

```bash
# Development
npm run dev              # Start dev server

# Testing
npm test                 # Run all tests
npm test -- --coverage   # Coverage report
npm run test:watch       # Watch mode

# Production
npm run build            # Build for production
```

---

## Testing Quickly

### Run All Tests
```bash
npm test
```

### Run Specific Test
```bash
npm test LoginPage.test.js
```

### Watch Tests
```bash
npm run test:watch
```

**Expected Result**: All tests pass ✅

---

## Customization

### Change Demo Account
Edit `/src/mocks/mockUsers.json`:
```json
{
  "email": "your.email@example.com",
  "password": "yourpassword",
  "firstName": "Your",
  "lastName": "Name"
}
```

### Modify Styling
- Forms: `/src/styles/auth.css`
- Header: `/src/styles/header.css`
- Colors: Update hex values in CSS files

### Add New Route
In `src/App.js`:
```jsx
<Route path="/newpage" element={<NewPage />} />
```

---

## Troubleshooting

### "npm: command not found"
- Install Node.js from nodejs.org

### Tests not running
```bash
npm install
npm test
```

### Port 3000 already in use
```bash
npm run dev -- --port 3001
```

### localStorage not working
- Check browser DevTools → Application → LocalStorage
- Make sure cookies/storage enabled

### Can't login with demo account
- Check mockUsers.json in `/src/mocks/`
- Verify email and password match exactly
- Check browser console for errors (F12)

---

## Browser DevTools Tips

### Check Session Data
1. Open DevTools (F12)
2. Go to Application tab
3. Left sidebar → LocalStorage
4. Look for `auth_user` key
5. See full user object in JSON format

### Check Network
1. Network tab
2. No real API calls (all mock)
3. Simulated 800ms delays on auth operations

### Console
1. No errors should appear
2. Warnings are safe (React StrictMode)

---

## What's Implemented

✅ Login with email/password
✅ Signup with validation
✅ Password reset flow
✅ Session persistence
✅ Protected routes
✅ User header with avatar
✅ Dropdown menu
✅ Logout
✅ Responsive design
✅ Form validation
✅ Error handling
✅ Loading states
✅ 100+ unit tests
✅ Facebook-style design
✅ Accessibility features

---

## What's Not (Frontend-Only Demo)

❌ Real backend API
❌ Database storage
❌ Email sending
❌ Password hashing
❌ HTTPS/security (demo only)
❌ Rate limiting
❌ 2FA/MFA
❌ Social login

---

## Next Steps

### Learn the Code
1. Start with `src/context/AuthContext.js` (main logic)
2. Look at `src/pages/LoginPage.js` (UI implementation)
3. Check tests for usage examples

### Run Tests
```bash
npm test
```

### Make Changes
1. Edit files in `src/`
2. App auto-reloads
3. See changes live

### Deploy
```bash
npm run build
# Deploy the `build/` directory
```

---

## Documentation

- **README.md** - Full project overview
- **AUTH_SYSTEM.md** - Detailed auth documentation
- **DEMO_GUIDE.md** - Interactive demo walkthrough
- **IMPLEMENTATION_SUMMARY.md** - Technical implementation details
- **QUICK_START.md** - This file

---

## Support

### Can't Find Something?
1. Check `README.md` for overview
2. Check `AUTH_SYSTEM.md` for auth details
3. Check `DEMO_GUIDE.md` for interactive instructions
4. Check browser console (F12) for errors

### Want to Understand the Code?
1. Start with `src/App.js` (routing structure)
2. Read `src/context/AuthContext.js` (auth logic)
3. Look at `src/pages/LoginPage.js` (form example)
4. Check tests for usage patterns

---

## Summary

| Action | How |
|--------|-----|
| Start app | `npm run dev` |
| Quick login | Click demo button |
| Run tests | `npm test` |
| Read docs | Check README.md |
| Explore code | `src/` folder |
| Test mobile | DevTools device toolbar |
| Check session | DevTools LocalStorage |

**Ready?** Run `npm install && npm run dev` and click "Demo (John Doe)"! 🚀
